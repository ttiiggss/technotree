import { describe, expect, it } from 'vitest'
import { globalNodes, globalRelationships, globalSources } from '../data/global'
import { validateArchive } from './archive'

describe('global archive', () => {
  it('has unique, valid, sourced entities', () => {
    expect(validateArchive(globalNodes, globalRelationships, new Set(globalSources.map((source) => source.id)))).toEqual([])
  })

  it('contains every planned scene and entity layer', () => {
    expect(new Set(globalNodes.map((node) => node.scene))).toEqual(new Set(['detroit', 'chicago', 'trance', 'europe-uk', 'infrastructure', 'global-cities']))
    expect(globalNodes.some((node) => node.kind === 'machine')).toBe(true)
    expect(globalNodes.some((node) => node.kind === 'venue')).toBe(true)
    expect(globalNodes.some((node) => node.kind === 'city')).toBe(true)
  })

  it('includes documented Melbourne label infrastructure', () => {
    const melbourneRelationships = globalRelationships.filter((relationship) => relationship.from === 'melbourne-city' || relationship.from === 'butter-sessions')
    expect(melbourneRelationships).toHaveLength(2)
    expect(melbourneRelationships.every((relationship) => relationship.confidence === 'documented' && relationship.sourceIds.includes('butter-sessions-global'))).toBe(true)
  })

  it('includes documented London city relationships', () => {
    const londonRelationships = globalRelationships.filter((relationship) => relationship.from === 'london-city')
    expect(londonRelationships).toHaveLength(3)
    expect(londonRelationships.every((relationship) => relationship.confidence === 'documented')).toBe(true)
  })

  it('includes documented Berlin city relationships', () => {
    const berlinRelationships = globalRelationships.filter((relationship) => relationship.from === 'berlin-city')
    expect(berlinRelationships).toHaveLength(2)
    expect(berlinRelationships.every((relationship) => relationship.confidence === 'documented' && relationship.sourceIds.includes('tresor-berlin-global'))).toBe(true)
  })
})
