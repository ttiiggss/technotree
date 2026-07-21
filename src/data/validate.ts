import { nodes, relationships, sources } from './detroit'
import { cities, validateCityCitations } from './cities'
import { citations, validateCitations } from './citations'
import { validateArchive } from '../lib/archive'

const errors = [
  ...validateArchive(nodes, relationships, new Set(sources.map((source) => source.id))),
  ...validateCitations(),
  ...validateCityCitations(cities, new Set(citations.map((citation) => citation.id))),
]
if (errors.length) throw new Error(`Archive validation failed:\n${errors.join('\n')}`)
