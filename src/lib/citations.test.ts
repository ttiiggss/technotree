import { describe, expect, it } from 'vitest'
import { citations, citationSources, resolveCitations, validateCitations } from '../data/citations'
import { cities, validateCityCitations } from '../data/cities'

describe('claim citations', () => {
  it('resolves every citation to a complete source', () => {
    const sourceIds = new Set(citationSources.map((source) => source.id))
    for (const citation of citations) expect(sourceIds.has(citation.sourceId)).toBe(true)
    for (const source of citationSources) {
      expect(source.url).toMatch(/^https:\/\//)
      expect(source.accessed).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(source.publisher.length).toBeGreaterThan(2)
      expect(source.author.length).toBeGreaterThan(2)
      expect(source.note.length).toBeGreaterThan(2)
    }
    for (const citation of citations) expect(citation.locator.length).toBeGreaterThan(2)
    expect(validateCitations()).toEqual([])
  })

  it('returns references in requested order', () => {
    expect(resolveCitations(['detroit-general', 'machine-history']).map((entry) => entry.citation.id)).toEqual(['detroit-general', 'machine-history'])
  })

  it('keeps city summary and entity citations valid', () => {
    expect(validateCityCitations(cities, new Set(citations.map((citation) => citation.id)))).toEqual([])
    for (const city of cities) {
      expect(city.summaryCitationIds.every((id) => city.citationIds.includes(id))).toBe(true)
    }
  })
})
