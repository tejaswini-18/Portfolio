import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import BubbleMenu from '../BubbleMenu'
import Bubble from '../Bubble'

describe('BubbleMenu', () => {
    it('renders without crashing', () => {
        const { container } = render(<BubbleMenu onSelect={() => { }} />)
        expect(container).toBeInTheDocument()
        console.log(container.innerHTML)
    })
})
