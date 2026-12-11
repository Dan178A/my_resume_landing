"""Pista del video DropAudio CCS × Mercado Libre: base electrónica sutil y SFX suaves, sintetizados.
Uso: python motion/mercadolibre/audio.py salida.wav   (48 s, 44,1 kHz, estéreo)
Todo se genera aquí con NumPy: no hay samples de terceros ni licencias que revisar."""
import sys, wave
import numpy as np

SR, DUR, BPM = 44100, 48.0, 100
n = int(SR * DUR)
t = np.arange(n) / SR
rng = np.random.default_rng(7)
beat = 60 / BPM


def lowpass(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


def env(start, attack, hold, release):
    e = np.zeros(n)
    a, h, r = int(attack * SR), int(hold * SR), int(release * SR)
    s = int(start * SR)
    seg = np.concatenate([np.linspace(0, 1, a, endpoint=False), np.ones(h), np.linspace(1, 0, r) ** 2])
    seg = seg[: max(0, n - s)]
    e[s:s + len(seg)] = seg
    return e


# Pad: cuatro acordes (La menor, Fa, Do, Sol) de cuatro compases cada 9,6 s, senos con leve desafinación
chords = [[110.0, 164.81, 220.0, 261.63], [87.31, 174.61, 220.0, 261.63], [130.81, 164.81, 196.0, 261.63], [98.0, 146.83, 196.0, 246.94]]
bar = beat * 4
pad = np.zeros(n)
for k in range(int(DUR / (bar * 1)) + 1):
    notes = chords[k % 4]
    e = env(k * bar, 0.9, bar - 1.2, 1.4)
    for f in notes:
        for det in (-0.35, 0.35):
            pad += e * np.sin(2 * np.pi * (f + det) * t + rng.uniform(0, 6.28)) * 0.5
        pad += e * np.sin(2 * np.pi * f * 2 * t) * 0.12
pad *= 0.045 * (1 + 0.15 * np.sin(2 * np.pi * 0.11 * t))

# Pulso grave en negras y un hi-hat muy bajo en corcheas, desde el segundo 4
sub = np.zeros(n)
hat = np.zeros(n)
noise = rng.standard_normal(n)
for b in np.arange(4.0, 46.5, beat):
    s = int(b * SR)
    L = int(0.32 * SR)
    tt = np.arange(L) / SR
    sub[s:s + L] += np.sin(2 * np.pi * (48 + 30 * np.exp(-tt * 28)) * tt) * np.exp(-tt * 11)
for b in np.arange(10.0, 46.5, beat / 2):
    s = int(b * SR)
    L = int(0.05 * SR)
    tt = np.arange(L) / SR
    hat[s:s + L] += (noise[s:s + L] - np.roll(noise[s:s + L], 1)) * np.exp(-tt * 90)
sub *= 0.16
hat *= 0.012

# SFX: un barrido de aire en cada transición de escena y un tic en cada función del panel
sfx = np.zeros(n)
for at in (0.1, 4.0, 10.0, 22.0, 36.0, 43.0):
    L = int(1.1 * SR)
    s = max(0, int((at - 0.55) * SR))
    w = rng.standard_normal(L)
    w = lowpass(w, 900) * np.sin(np.linspace(0, np.pi, L)) ** 2
    sfx[s:s + L] += w[: n - s] * 0.5
for at in [22.9 + i * 2.6 + 1.35 for i in range(5)] + [11.0 + i * 0.75 for i in range(5)]:
    s = int(at * SR)
    L = int(0.18 * SR)
    tt = np.arange(L) / SR
    sfx[s:s + L] += np.sin(2 * np.pi * 1320 * tt) * np.exp(-tt * 38) * 0.07

mix = pad + sub + hat + sfx
fade = np.minimum(1, np.minimum(t / 1.2, (DUR - t) / 2.2))
mix *= np.clip(fade, 0, 1)
mix /= max(1e-9, np.abs(mix).max()) / 0.5          # deja margen: la música acompaña, no manda
left = mix + 0.3 * np.roll(pad, 441)
right = mix + 0.3 * np.roll(pad, -441)
st = np.stack([left, right], axis=1)
st /= max(1e-9, np.abs(st).max()) / 0.55
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((st * 32767).astype('<i2').tobytes())
