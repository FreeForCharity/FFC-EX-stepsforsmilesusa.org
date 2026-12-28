import React from 'react'
import { render, screen } from '@testing-library/react'
import PastMissionsPage from '../../src/app/past-missions/page'
import { pastMissions, pastMissionsImpact } from '../../src/data/past-missions'

describe('Past Missions page', () => {
  it('shows every mission photo with its caption, in order', () => {
    const { container } = render(<PastMissionsPage />)
    expect(screen.getByRole('heading', { level: 1, name: 'Past Missions' })).toBeInTheDocument()
    const captions = Array.from(container.querySelectorAll('figcaption')).map((c) => c.textContent)
    expect(captions).toEqual(pastMissions.map((photo) => photo.caption))
    for (const photo of pastMissions) {
      expect(screen.getByAltText(photo.alt)).toBeInTheDocument()
    }
  })

  it('shows the Our Impact box above the photos', () => {
    const { container } = render(<PastMissionsPage />)
    const impact = screen.getByRole('region', { name: 'Our Impact' })
    for (const item of pastMissionsImpact) {
      expect(impact.textContent).toContain(item.figure)
      expect(impact.textContent).toContain(item.label)
    }
    const firstPhoto = container.querySelector('figure')
    expect(firstPhoto).not.toBeNull()
    const order = impact.compareDocumentPosition(firstPhoto as Node)
    expect(order & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
