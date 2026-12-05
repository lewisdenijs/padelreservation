import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { TrainingBookingForm } from '../../src/app/(site)/workshops/[slug]/TrainingBookingForm'

describe('training booking made-up-data notice', () => {
  it('shows the shared notice and connects it to the form', () => {
    const html = renderToString(createElement(TrainingBookingForm, {
      workshopSlug: 'padel-basics',
      workshopTitle: 'Padel basics',
      day: 'Tuesday',
      startTime: '18:30',
      endTime: '20:00',
      groupSize: 4,
    }))

    expect(html).toContain('This is a practice project: use made-up details; no one will contact you.')
    expect(html).toContain('aria-describedby="training-made-up-details"')
    expect(html).toContain('id="training-made-up-details"')
    expect(html).toMatch(/for="name"[^>]*>Your name <span[^>]*>\(required\)<\/span>/)
    expect(html).toMatch(/for="email"[^>]*>E-mail address <span[^>]*>\(required\)<\/span>/)
  })
})
