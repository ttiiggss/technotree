export type NodeKind = 'artist' | 'collective' | 'label' | 'institution' | 'machine' | 'city' | 'venue'
export type BranchId = 'origins' | 'first-wave' | 'ur' | 'minimal' | 'electro' | 'second-wave' | 'continuum'
export type RelationshipType = 'influenced' | 'member-of' | 'alias-of' | 'released-on' | 'collaborated' | 'shared-scene'

export type Source = {
  id: string
  title: string
  publisher: string
  url: string
  author?: string
  published?: string
  accessed?: string
  note?: string
}

export type Citation = { id: string; sourceId: string; locator?: string; note: string }

export type Release = {
  title: string
  year: number
  label: string
}

export type ArchiveNode = {
  id: string
  name: string
  kind: NodeKind
  year: number
  city: string
  branch: BranchId
  role: string
  summary: string
  aliases?: string[]
  releases?: Release[]
}

export type Relationship = {
  from: string
  to: string
  type: RelationshipType
  confidence: 'documented' | 'editorial'
  sourceIds: string[]
}

export type Chapter = {
  id: string
  years: string
  title: string
  kicker: string
  body: string
  focusIds: string[]
}
