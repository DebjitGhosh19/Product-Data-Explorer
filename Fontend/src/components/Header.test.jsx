import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Header from './Header'

describe('Header', () => {
  it('renders brand and navigation items', () => {
    render(<Header />)
    expect(screen.getByText('World of Books')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Skip to main content/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Search/i })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /Search books/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /^Fiction Books$/i })).toBeInTheDocument()
  })

  it('calls onNavigate when a nav item is clicked', async () => {
    const user = userEvent.setup()
    const onNavigate = vi.fn()
    render(<Header onNavigate={onNavigate} />)
    const btn = screen.getByRole('button', { name: /^Fiction Books$/i })
    await user.click(btn)
    expect(onNavigate).toHaveBeenCalledWith('categories', expect.any(Object))
  })
})


