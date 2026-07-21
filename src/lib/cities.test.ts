import { describe, expect, it } from 'vitest'
import { cities, cityLinkCitationIds, cityLinkName, validateCityCitations } from '../data/cities'
import { citations } from '../data/citations'

describe('city archive',()=>{
  it('has unique complete records',()=>{
    expect(new Set(cities.map(city=>city.id)).size).toBe(cities.length)
    for(const city of cities){
      if(!city.requiresClaimCitations) expect(city.artists.length).toBeGreaterThan(2)
      expect(city.scenes.length).toBeGreaterThan(0)
    }
  })

  it('contains requested cities with valid citations',()=>{
    expect(['ibiza','london','melbourne'].every(id=>cities.some(city=>city.id===id))).toBe(true)
    const ids=new Set(citations.map(citation=>citation.id))
    for(const city of cities)for(const id of city.citationIds)expect(ids.has(id)).toBe(true)
    expect(validateCityCitations(cities, ids)).toEqual([])
  })

  it('uses focused citations for the first city research batch',()=>{
    const focusedCities=['ibiza','london','melbourne','berlin','tokyo']
    for(const id of focusedCities){
      const city=cities.find(entry=>entry.id===id)!
      const cityCitations=city.citationIds.map(citationId=>citations.find(citation=>citation.id===citationId)!)
      expect(cityCitations.some(citation=>citation.locator)).toBe(true)
    }
  })

  it('preserves Melbourne’s documented entity records',()=>{
    const melbourne=cities.find(city=>city.id==='melbourne')!
    const documented=[...melbourne.scenes,...melbourne.artists,...melbourne.venues,...melbourne.labels,...melbourne.transmissions]
    expect(melbourne.requiresClaimCitations).toBe(true)
    expect(documented.every(link=>cityLinkCitationIds(link).length>0)).toBe(true)
    expect(documented.map(cityLinkName)).toEqual(['Techno','Zen Paradox','Voiteck','Steve Law','Sleep D','Global Village','The Lounge','Killing Time','Melbourne Electronic Sound Studio','IF? Records','Butter Sessions','Zen Paradox — Eternal Brainwave','Sleep D — Big Sky, Liquid Sun'])
    expect(melbourne.machines).toEqual([])
  })

  it('limits Ibiza to documented claims',()=>{
    const ibiza=cities.find(city=>city.id==='ibiza')!
    const documented=[...ibiza.scenes,...ibiza.artists,...ibiza.venues,...ibiza.labels,...ibiza.machines,...ibiza.transmissions]
    expect(ibiza.requiresClaimCitations).toBe(true)
    expect(documented.every(link=>cityLinkCitationIds(link).length>0)).toBe(true)
    expect(documented.map(cityLinkName)).toEqual(['Balearic beat','Amnesia','Café del Mar'])
    expect(ibiza.artists).toEqual([])
    expect(ibiza.labels).toEqual([])
    expect(ibiza.machines).toEqual([])
    expect(ibiza.transmissions).toEqual([])
  })

  it('limits London to documented claims',()=>{
    const london=cities.find(city=>city.id==='london')!
    const documented=[...london.scenes,...london.artists,...london.venues,...london.labels,...london.machines,...london.transmissions]
    expect(london.requiresClaimCitations).toBe(true)
    expect(documented.every(link=>cityLinkCitationIds(link).length>0)).toBe(true)
    expect(documented.map(cityLinkName)).toEqual(['Acid house','Jungle','The KLF','Orbital','Shoom','Roland TB-303','Orbital — Chime'])
    expect(london.labels).toEqual([])
  })

  it('limits Berlin to documented claims',()=>{
    const berlin=cities.find(city=>city.id==='berlin')!
    const documented=[...berlin.scenes,...berlin.artists,...berlin.venues,...berlin.labels,...berlin.machines,...berlin.transmissions]
    expect(berlin.requiresClaimCitations).toBe(true)
    expect(documented.every(link=>cityLinkCitationIds(link).length>0)).toBe(true)
    expect(documented.map(cityLinkName)).toEqual(['Techno','Tresor','Berghain','Tresor Records','Ostgut Ton'])
    expect(berlin.artists).toEqual([])
    expect(berlin.machines).toEqual([])
    expect(berlin.transmissions).toEqual([])
  })

  it('limits Tokyo to documented claims',()=>{
    const tokyo=cities.find(city=>city.id==='tokyo')!
    const documented=[...tokyo.scenes,...tokyo.artists,...tokyo.venues,...tokyo.transmissions]
    expect(tokyo.summaryCitationIds).toHaveLength(4)
    expect(tokyo.requiresClaimCitations).toBe(true)
    expect(documented.every(link=>cityLinkCitationIds(link).length>0)).toBe(true)
    expect(documented.map(cityLinkName)).toEqual(['Techno','Ken Ishii','Takkyu Ishino','Wata Igarashi','Contact','Ken Ishii — Extra'])
    expect(tokyo.labels).toEqual([])
    expect(tokyo.machines).toEqual([])
  })
})
