import { chicagoBranches, tranceBranches, type ExpansionBranch } from './expansions'
import type { Relationship } from '../types/archive'

export type EditionId = 'chicago' | 'trance'
export type EditionProfile = {
  id: string
  name: string
  year: number
  city: string
  branchId: string
  branchName: string
  color: string
  summary: string
  labels: string[]
  transmissions: string[]
  edition: EditionId
}

function profiles(edition: EditionId, branches: ExpansionBranch[]): EditionProfile[] {
  return branches.flatMap((branch) => branch.artists.filter((artist) => artist.id).map((artist) => ({ id: artist.id!, name: artist.name, year: artist.year, city: artist.city, branchId: branch.id, branchName: branch.name, color: branch.color, summary: artist.note, labels: branch.labels, transmissions: branch.transmissions, edition })))
}

export const editionProfiles = [...profiles('chicago', chicagoBranches), ...profiles('trance', tranceBranches)]

const rel = (edition: EditionId, from: string, to: string, confidence: Relationship['confidence'] = 'editorial'): Relationship => ({ from, to, type: 'influenced', confidence, sourceIds: [edition === 'chicago' ? 'brewster-broughton' : 'reynolds-energy'] })
export const editionRelationships: Record<EditionId, Relationship[]> = {
  chicago: [rel('chicago','the-warehouse','frankie-knuckles'),rel('chicago','music-box','ron-hardy'),rel('chicago','frankie-knuckles','larry-heard'),rel('chicago','ron-hardy','phuture'),rel('chicago','jesse-saunders','marshall-jefferson'),rel('chicago','larry-heard','cajmere'),rel('chicago','phuture','armando'),rel('chicago','phuture','tyree-cooper'),rel('chicago','cajmere','dj-deeon'),rel('chicago','dj-deeon','rp-boo'),rel('chicago','dj-funk','traxman')],
  trance: [rel('trance','the-klf','dance-2-trance'),rel('trance','age-of-love','jam-spoon','documented'),rel('trance','cosmic-baby','energy-52'),rel('trance','dance-2-trance','jam-spoon'),rel('trance','sasha','john-digweed','documented'),rel('trance','spooky','bedrock'),rel('trance','bt','way-out-west'),rel('trance','hardfloor','art-of-trance'),rel('trance','hardfloor','emmanuel-top'),rel('trance','art-of-trance','union-jack'),rel('trance','art-of-trance','hallucinogen'),rel('trance','hallucinogen','astral-projection')],
}
