import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const deskPage = readFileSync(new URL('./desk/page.tsx', import.meta.url), 'utf8')
const footer = readFileSync(new URL('./SiteFooter.tsx', import.meta.url), 'utf8')
const privacy = readFileSync(new URL('./privacy/page.tsx', import.meta.url), 'utf8')
const terms = readFileSync(new URL('./terms/page.tsx', import.meta.url), 'utf8')

describe('Circuit Studio public contact links', () => {
  it('points Work with us at the desk to circuitstudio.ca', () => {
    expect(deskPage).toContain('<a href="https://circuitstudio.ca">Work with us</a>')
    expect(deskPage).not.toMatch(/circuitstudio\.ai/i)
  })

  it('uses contact@circuitstudio.ca in the shared footer and legal pages', () => {
    for (const source of [footer, privacy, terms]) {
      expect(source).toContain('mailto:contact@circuitstudio.ca')
      expect(source).toContain('contact@circuitstudio.ca')
      expect(source).not.toMatch(/circuitstudio\.ai/i)
    }
  })
})