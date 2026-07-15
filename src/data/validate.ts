import { nodes, relationships, sources } from './detroit'
import { validateArchive } from '../lib/archive'

const errors = validateArchive(nodes, relationships, new Set(sources.map((source) => source.id)))
if (errors.length) throw new Error(`Archive validation failed:\n${errors.join('\n')}`)
