import { describe, expect, it } from 'vitest'
import { nodes, relationships, sources } from '../data/detroit'
import { getLineage, validateArchive } from './archive'

describe('Detroit archive', () => {
  it('contains only valid sourced relationships', () => {
    expect(validateArchive(nodes, relationships, new Set(sources.map((source) => source.id)))).toEqual([])
  })

  it('traces influence recursively in both directions', () => {
    const lineage = getLineage('ur', relationships)
    expect(lineage.ancestors.has('atkins')).toBe(true)
    expect(lineage.descendants.has('huey')).toBe(true)
    expect(lineage.related.has('ur')).toBe(true)
  })

  it('keeps release dates chronological with their node', () => {
    for (const node of nodes) for (const release of node.releases ?? []) expect(release.year).toBeGreaterThanOrEqual(node.year - 1)
  })
})
