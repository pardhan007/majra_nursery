import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { business, stats } from './data'

describe('Majra Nursery home page', () => {
  it('renders the hero heading', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: /your garden dream/i })).toBeInTheDocument()
  })

  it('shows a label for every stat', () => {
    render(<App />)
    stats.forEach((s) => expect(screen.getByText(s.label)).toBeInTheDocument())
  })

  it('lists every phone number as a call link', () => {
    render(<App />)
    business.phones.forEach((ph) => {
      const links = document.querySelectorAll(`a[href="tel:+91${ph}"]`)
      expect(links.length).toBeGreaterThan(0)
    })
  })

  it('opens and closes the gallery lightbox', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /open photo: majra nursery entrance gate/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /^close$/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
