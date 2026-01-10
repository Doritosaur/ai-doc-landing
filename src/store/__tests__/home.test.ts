import { describe, it, expect } from 'vitest'
import { useHomeState } from '../home'

describe('useHomeState', () => {
    it('should initialize with default backers', () => {
        const { backers } = useHomeState.getState()
        expect(backers.length).toBeGreaterThan(0)
        expect(backers[0].name).toBe('Meta')
    })

    it('should initialize with default carousel items', () => {
        const { carousel } = useHomeState.getState()
        expect(carousel.length).toBeGreaterThan(0)
        expect(carousel[0].name).toBe('Meta')
    })
})
