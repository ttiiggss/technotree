import { describe, expect, it } from 'vitest'
import { cities } from '../data/cities'
import { citations } from '../data/citations'
describe('city archive',()=>{it('has unique complete records',()=>{expect(new Set(cities.map(city=>city.id)).size).toBe(cities.length);for(const city of cities){expect(city.artists.length).toBeGreaterThan(2);expect(city.scenes.length).toBeGreaterThan(0)}});it('contains requested cities with valid citations',()=>{expect(['ibiza','london','melbourne'].every(id=>cities.some(city=>city.id===id))).toBe(true);const ids=new Set(citations.map(citation=>citation.id));for(const city of cities)for(const id of city.citationIds)expect(ids.has(id)).toBe(true)})})
