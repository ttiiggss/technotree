import type { ArchiveNode, Relationship } from '../types/archive'

export function getLineage(id: string, relationships: Relationship[]) {
  const ancestors = new Set<string>()
  const descendants = new Set<string>()
  const influenceTypes = new Set(['influenced', 'collaborated', 'shared-scene'])

  const walk = (current: string, direction: 'up' | 'down', found: Set<string>) => {
    relationships.forEach((relationship) => {
      if (!influenceTypes.has(relationship.type)) return
      const matches = direction === 'up' ? relationship.to === current : relationship.from === current
      if (!matches) return
      const next = direction === 'up' ? relationship.from : relationship.to
      if (!found.has(next)) {
        found.add(next)
        walk(next, direction, found)
      }
    })
  }

  walk(id, 'up', ancestors)
  walk(id, 'down', descendants)
  return { ancestors, descendants, related: new Set([id, ...ancestors, ...descendants]) }
}

export function validateArchive(nodes: ArchiveNode[], relationships: Relationship[], sourceIds: Set<string>) {
  const errors: string[] = []
  const ids = new Set<string>()
  nodes.forEach((node) => {
    if (ids.has(node.id)) errors.push(`Duplicate node id: ${node.id}`)
    ids.add(node.id)
  })
  relationships.forEach((relationship) => {
    if (!ids.has(relationship.from)) errors.push(`Unknown relationship source: ${relationship.from}`)
    if (!ids.has(relationship.to)) errors.push(`Unknown relationship target: ${relationship.to}`)
    if (!relationship.sourceIds.length) errors.push(`Unsourced relationship: ${relationship.from} -> ${relationship.to}`)
    relationship.sourceIds.forEach((id) => { if (!sourceIds.has(id)) errors.push(`Unknown source: ${id}`) })
  })
  return errors
}
