import { describe, expect, it } from 'vitest'
import { globalNodes, globalRelationships, globalSources } from '../data/global'
import { validateArchive } from './archive'

describe('global archive', () => {
  it('has unique, valid, sourced entities', () => {
    expect(validateArchive(globalNodes, globalRelationships, new Set(globalSources.map((source) => source.id)))).toEqual([])
  })

  it('contains every planned scene and entity layer', () => {
    expect(new Set(globalNodes.map((node) => node.scene))).toEqual(new Set(['detroit', 'chicago', 'trance', 'europe-uk', 'infrastructure']))
    expect(globalNodes.some((node) => node.kind === 'machine')).toBe(true)
    expect(globalNodes.some((node) => node.kind === 'venue')).toBe(true)
    expect(globalNodes.some((node) => node.kind === 'city')).toBe(true)
  })
})
