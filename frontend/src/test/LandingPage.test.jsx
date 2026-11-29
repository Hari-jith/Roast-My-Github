import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import LandingPage from '../pages/LandingPage'

describe('LandingPage Component', () => {
  it('renders without error', () => {
    render(<LandingPage onRoast={vi.fn()} />)
    expect(screen.getByText('Roast My GitHub')).toBeInTheDocument()
  })

  it('shows tagline text', () => {
    render(<LandingPage onRoast={vi.fn()} />)
    expect(
      screen.getByText('Your GitHub looks fine. Your commit history has other opinions.')
    ).toBeInTheDocument()
  })

  it('validates empty username', () => {
    const handleRoast = vi.fn()
    render(<LandingPage onRoast={handleRoast} />)

    const button = screen.getByRole('button', { name: /roast me/i })
    fireEvent.click(button)

    expect(screen.getByText('Username cannot be empty')).toBeInTheDocument()
    expect(handleRoast).not.toHaveBeenCalled()
  })

  it('validates invalid username characters', () => {
    const handleRoast = vi.fn()
    render(<LandingPage onRoast={handleRoast} />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    // Test spaces / invalid chars
    fireEvent.change(input, { target: { value: 'bad user name' } })
    fireEvent.click(button)

    expect(
      screen.getByText(/Username can only contain alphanumeric characters and hyphens/i)
    ).toBeInTheDocument()
    expect(handleRoast).not.toHaveBeenCalled()
  })

  it('shows validation error for invalid input with special symbols', () => {
    const handleRoast = vi.fn()
    render(<LandingPage onRoast={handleRoast} />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    fireEvent.change(input, { target: { value: 'user@bad!' } })
    fireEvent.click(button)

    expect(
      screen.getByText(/Username can only contain alphanumeric characters and hyphens/i)
    ).toBeInTheDocument()
    expect(handleRoast).not.toHaveBeenCalled()
  })

  it('calls onRoast with valid username on button click', () => {
    const handleRoast = vi.fn()
    render(<LandingPage onRoast={handleRoast} />)

    const input = screen.getByPlaceholderText('Enter GitHub username')
    const button = screen.getByRole('button', { name: /roast me/i })

    fireEvent.change(input, { target: { value: 'torvalds' } })
    fireEvent.click(button)

    expect(handleRoast).toHaveBeenCalledWith('torvalds')
  })
})
