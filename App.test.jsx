import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('App Integration', () => {
    it('renders bubbles after landing click without throwing', async () => {
        const { container } = render(<App />)
        expect(screen.getByText(/Creative Developer/i)).toBeInTheDocument()

        const landingDiv = screen.getByText(/CLICK TO INITIALIZE/i).closest('div').parentElement.parentElement
        fireEvent.click(landingDiv)

        // Wait for the hint text from BubbleMenu to appear
        await waitFor(() => {
            expect(screen.getByText(/Pop the Bubble/i)).toBeInTheDocument()
        }, { timeout: 2000 })

        console.log("App HTML after animation:", container.innerHTML)
    })
})
