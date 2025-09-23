import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App navigation', () => {
  it('renders Home and navigates to categories via Header', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByText(/Welcome to World of Books/i)).toBeInTheDocument()
    const navBtn = screen.getByRole('button', { name: /Fiction Books/i })
    await user.click(navBtn)
    // After navigation, Category page should render a heading or back button
    // We only assert that Home hero is no longer present to keep the test generic
    expect(screen.queryByText(/Welcome to World of Books/i)).not.toBeInTheDocument()
  })
})


