import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'
import { business, whatsapp } from './data'
import { enhance } from './enhance'

describe('Majra Nursery', () => {
  it('delivers the brand and primary contact without enhancement', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Majra Nursery')
    expect(screen.getByText('Call now')).toHaveAttribute('href', 'tel:+919813220445')
    expect(screen.getByText('Explore plants')).toHaveAttribute('href', '#plants')
  })
  it('exposes all categories with specific enquiry links', () => {
    render(<App path="/plants" />)
    expect(screen.getAllByRole('article')).toHaveLength(8)
    expect(decodeURIComponent(screen.getByText('Ask about fruit trees').href)).toContain(
      '919813220445?text=Hello Majra Nursery',
    )
  })
  it('supports keyboard gallery navigation and closing', () => {
    render(<App />)
    const dialog = document.querySelector('dialog')
    dialog.showModal = () => dialog.setAttribute('open', '')
    dialog.close = () => dialog.removeAttribute('open')
    enhance(document, business, whatsapp)
    fireEvent.click(screen.getByAltText('Illustrated Majra Nursery entrance'))
    expect(screen.getByRole('dialog')).toHaveTextContent('6 / 15')
    fireEvent.keyDown(dialog, { key: 'ArrowRight' })
    expect(dialog).toHaveTextContent('7 / 15')
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
  it('prepares a WhatsApp draft without sending it', () => {
    render(<App path="/contact" />)
    enhance(document, business, whatsapp)
    const open = vi.spyOn(window, 'open').mockImplementation(() => null)
    fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'QA' } })
    fireEvent.change(screen.getByLabelText('Phone number'), { target: { value: '9813220445' } })
    fireEvent.click(screen.getByText('Continue to WhatsApp'))
    expect(decodeURIComponent(open.mock.calls[0][0])).toContain(
      "919813220445?text=Hello Majra Nursery, I'm QA.",
    )
    open.mockRestore()
  })
})
