import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Landing from '../Landing'

describe('Landing Component', () => {
    it('renders the name and tagline correctly', () => {
        render(<Landing onEnter={() => { }} />)

        // Check if name is present
        expect(screen.getByText(/Tejaswini/i)).toBeInTheDocument()
        expect(screen.getByText(/Dharne/i)).toBeInTheDocument()

        // Check if tagline is present
        expect(screen.getByText(/Creative Developer/i)).toBeInTheDocument()
    })

    it('renders the download resume button', () => {
        render(<Landing onEnter={() => { }} />)

        const resumeLink = screen.getByText(/Download Resume/i)
        expect(resumeLink).toBeInTheDocument()
        expect(resumeLink.closest('a')).toHaveAttribute('href', '/resume.pdf')
    })

    it('calls onEnter when the container is clicked', () => {
        const handleEnter = vi.fn()
        render(<Landing onEnter={handleEnter} />)

        // Click the main container (using a text element as a target inside the container)
        const textElement = screen.getByText(/click anywhere to enter/i)
        fireEvent.click(textElement)

        expect(handleEnter).toHaveBeenCalledTimes(1)
    })

    it('does not call onEnter when the resume button is clicked due to propagation stop', () => {
        const handleEnter = vi.fn()
        render(<Landing onEnter={handleEnter} />)

        const resumeLink = screen.getByText(/Download Resume/i)
        fireEvent.click(resumeLink)

        expect(handleEnter).not.toHaveBeenCalled()
    })
})
