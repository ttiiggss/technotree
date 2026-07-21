export type Route =
  | { page: 'global'; nodeId?: string }
  | { page: 'detroit'; nodeId?: string }
  | { page: 'trance'; nodeId?: string }
  | { page: 'chicago'; nodeId?: string }
  | { page: 'machines'; nodeId?: string }
  | { page: 'journey' }
  | { page: 'methodology' }
  | { page: 'cities'; nodeId?: string }
  | { page: 'not-found' }

export function parseRoute(pathname: string): Route {
  if (pathname === '/') return { page: 'global' }
  if (pathname === '/atlas') return { page: 'global' }
  if (pathname === '/machines') return { page: 'machines' }
  const machine = pathname.match(/^\/machines\/([^/]+)\/?$/)
  if (machine) return { page: 'machines', nodeId: decodeURIComponent(machine[1]) }
  if (pathname === '/journey/tb303') return { page: 'journey' }
  if (pathname === '/methodology') return { page: 'methodology' }
  if (pathname === '/cities') return { page: 'cities' }
  const city = pathname.match(/^\/cities\/([^/]+)\/?$/)
  if (city) return { page: 'cities', nodeId: decodeURIComponent(city[1]) }
  if (pathname === '/detroit') return { page: 'detroit' }
  const signal = pathname.match(/^\/signal\/([^/]+)\/?$/)
  if (signal) return { page: 'global', nodeId: decodeURIComponent(signal[1]) }
  const artist = pathname.match(/^\/(?:artist|label|collective|institution)\/([^/]+)\/?$/)
  if (artist) return { page: 'detroit', nodeId: decodeURIComponent(artist[1]) }
  if (pathname === '/trance' || pathname === '/chapter/trance') return { page: 'trance' }
  const tranceSignal = pathname.match(/^\/trance\/signal\/([^/]+)\/?$/)
  if (tranceSignal) return { page: 'trance', nodeId: decodeURIComponent(tranceSignal[1]) }
  if (pathname === '/chicago' || pathname === '/chapter/chicago') return { page: 'chicago' }
  const chicagoSignal = pathname.match(/^\/chicago\/signal\/([^/]+)\/?$/)
  if (chicagoSignal) return { page: 'chicago', nodeId: decodeURIComponent(chicagoSignal[1]) }
  return { page: 'not-found' }
}

export function nodePath(kind: string, id: string) {
  return `/${kind}/${encodeURIComponent(id)}`
}
