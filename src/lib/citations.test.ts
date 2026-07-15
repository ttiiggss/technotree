import { describe, expect, it } from 'vitest'
import { citations, citationSources, resolveCitations } from '../data/citations'

describe('claim citations', () => {
  it('resolves every citation to a complete source', () => {
    const sourceIds = new Set(citationSources.map((source) => source.id))
    for (const citation of citations) expect(sourceIds.has(citation.sourceId)).toBe(true)
    for (const source of citationSources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(source.publisher.length).toBeGreaterThan(2)
    }
  })

  it('returns references in requested order', () => {
    expect(resolveCitations(['detroit-general', 'machine-history']).map((entry) => entry.citation.id)).toEqual(['detroit-general', 'machine-history'])
  })
})
