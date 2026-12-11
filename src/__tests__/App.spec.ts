import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import { createHead } from '@unhead/vue/client'
import App from '../App.vue'

describe('App', () => {
  it('mounts renders properly', () => {
    const wrapper = mount(App, { global: { plugins: [createHead()] } })
    expect(wrapper.text()).toContain('Daniel Silva')
  })
})
