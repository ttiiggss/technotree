import { describe, expect, it } from 'vitest'
import { nodePath, parseRoute } from './router'

describe('route parser', () => {
  it('recognizes every edition', () => {
    expect(parseRoute('/')).toEqual({ page: 'global' })
    expect(parseRoute('/trance')).toEqual({ page: 'trance' })
    expect(parseRoute('/chapter/chicago')).toEqual({ page: 'chicago' })
  })

  it('restores global signal links', () => {
    expect(parseRoute('/signal/tb303')).toEqual({ page: 'global', nodeId: 'tb303' })
  })
  it('restores expansion signal links', () => {
    expect(parseRoute('/chicago/signal/phuture')).toEqual({ page: 'chicago', nodeId: 'phuture' })
    expect(parseRoute('/trance/signal/hardfloor')).toEqual({ page: 'trance', nodeId: 'hardfloor' })
  })
  it('restores city archive links',()=>{expect(parseRoute('/cities')).toEqual({page:'cities'});expect(parseRoute('/cities/melbourne')).toEqual({page:'cities',nodeId:'melbourne'})})

  it('restores direct node links', () => {
    expect(parseRoute('/artist/juan-atkins')).toEqual({ page: 'detroit', nodeId: 'juan-atkins' })
    expect(nodePath('label', 'planet-e')).toBe('/label/planet-e')
  })

  it('returns a not-found route', () => {
    expect(parseRoute('/not-a-signal')).toEqual({ page: 'not-found' })
  })
})
