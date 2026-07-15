import { useEffect, useRef, useState } from 'react'
import { Application, Container, FederatedPointerEvent, Graphics, Text, TextStyle } from 'pixi.js'
import { scaleLinear } from 'd3-scale'
import { branches } from '../../data/detroit'
import { getLineage } from '../../lib/archive'
import type { ArchiveNode, Relationship, RelationshipType } from '../../types/archive'

type Props = {
  nodes: ArchiveNode[]
  relationships: Relationship[]
  selectedId: string
  trace: boolean
  relationshipTypes: Set<RelationshipType>
  onSelect: (id: string) => void
  onHover: (id: string | null) => void
  cameraRequest: { ids: string[]; nonce: number } | null
}

type SceneState = {
  app: Application
  world: Container
  nodeGroups: Map<string, Container>
  linkGraphics: Map<Relationship, Graphics>
  positions: Map<string, { x: number; y: number }>
  scale: number
}

export function DetroitAtlas({ nodes, relationships, selectedId, trace, relationshipTypes, onSelect, onHover, cameraRequest }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<SceneState | null>(null)
  const callbacks = useRef({ onSelect, onHover })
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading')
  callbacks.current = { onSelect, onHover }

  useEffect(() => {
    if (!host.current) return
    const root = host.current
    const app = new Application()
    let disposed = false

    const init = async () => {
      try {
      await app.init({ resizeTo: root, antialias: true, backgroundAlpha: 0, resolution: Math.min(devicePixelRatio, 2), preference: 'webgl' })
      if (disposed) { app.destroy(true); return }
      root.appendChild(app.canvas)
      const world = new Container()
      app.stage.addChild(world)
      app.stage.eventMode = 'static'
      app.stage.hitArea = app.screen

      const width = 1600
      const height = 780
      const x = scaleLinear().domain([1975, 2025]).range([140, width - 120])
      const branchIds = Object.keys(branches) as (keyof typeof branches)[]
      const laneY = new Map(branchIds.map((branch, index) => [branch, 80 + index * 102]))
      const branchCounts = new Map<string, number>()
      const positions = new Map<string, { x: number; y: number }>()
      nodes.forEach((node) => {
        const key = `${node.branch}-${node.year}`
        const count = branchCounts.get(key) ?? 0
        branchCounts.set(key, count + 1)
        positions.set(node.id, { x: x(node.year) + count * 24, y: laneY.get(node.branch)! + (count % 3 - 1) * 24 })
      })

      const grid = new Graphics()
      branchIds.forEach((branch) => {
        const y = laneY.get(branch)!
        grid.moveTo(40, y).lineTo(width, y).stroke({ color: branches[branch].color, alpha: .12, width: 1 })
        const label = new Text({ text: branches[branch].label.toUpperCase(), style: new TextStyle({ fontFamily: 'monospace', fontSize: 9, fill: branches[branch].color, letterSpacing: 1.2 }) })
        label.position.set(45, y - 21)
        world.addChild(label)
      })
      for (let year = 1980; year <= 2020; year += 10) {
        const px = x(year)
        grid.moveTo(px, 35).lineTo(px, height - 35).stroke({ color: 0xffffff, alpha: .05, width: 1 })
        const label = new Text({ text: String(year), style: new TextStyle({ fontFamily: 'monospace', fontSize: 10, fill: 0x777a76, letterSpacing: 1 }) })
        label.position.set(px - 14, 18)
        world.addChild(label)
      }
      world.addChildAt(grid, 0)

      const linkGraphics = new Map<Relationship, Graphics>()
      relationships.forEach((relationship) => {
        const start = positions.get(relationship.from)
        const end = positions.get(relationship.to)
        if (!start || !end) return
        const path = new Graphics()
        const curve = Math.max(40, Math.abs(end.x - start.x) * .38)
        path.moveTo(start.x, start.y).bezierCurveTo(start.x + curve, start.y, end.x - curve, end.y, end.x, end.y)
        world.addChild(path)
        linkGraphics.set(relationship, path)
      })

      const nodeGroups = new Map<string, Container>()
      nodes.forEach((node) => {
        const position = positions.get(node.id)!
        const group = new Container({ x: position.x, y: position.y })
        group.eventMode = 'static'
        group.cursor = 'pointer'
        group.hitArea = { contains: (px: number, py: number) => px > -15 && px < 175 && py > -24 && py < 24 }
        const marker = new Graphics()
        marker.label = 'marker'
        const label = new Text({ text: node.name, style: new TextStyle({ fontFamily: 'Arial Narrow, sans-serif', fontSize: node.kind === 'artist' ? 12 : 10, fontWeight: node.kind === 'artist' ? '600' : '400', fill: 0xc4c7c0, letterSpacing: .4 }) })
        label.label = 'label'
        label.position.set(13, -7)
        const kind = new Text({ text: node.kind.toUpperCase(), style: new TextStyle({ fontFamily: 'monospace', fontSize: 6, fill: 0x686d67, letterSpacing: 1 }) })
        kind.label = 'kind'
        kind.position.set(13, 8)
        group.addChild(marker, label, kind)
        group.on('pointertap', () => callbacks.current.onSelect(node.id))
        group.on('pointerover', () => callbacks.current.onHover(node.id))
        group.on('pointerout', () => callbacks.current.onHover(null))
        world.addChild(group)
        nodeGroups.set(node.id, group)
      })

      let dragging = false
      let last = { x: 0, y: 0 }
      app.stage.on('pointerdown', (event: FederatedPointerEvent) => { dragging = true; last = { x: event.global.x, y: event.global.y } })
      app.stage.on('pointerup', () => { dragging = false })
      app.stage.on('pointerupoutside', () => { dragging = false })
      app.stage.on('pointermove', (event: FederatedPointerEvent) => {
        if (!dragging) return
        world.x += event.global.x - last.x
        world.y += event.global.y - last.y
        last = { x: event.global.x, y: event.global.y }
      })
      app.canvas.addEventListener('wheel', (event) => {
        event.preventDefault()
        const oldScale = world.scale.x
        const newScale = Math.max(.45, Math.min(2.2, oldScale * (event.deltaY > 0 ? .9 : 1.1)))
        const rect = app.canvas.getBoundingClientRect()
        const mx = event.clientX - rect.left
        const my = event.clientY - rect.top
        world.x = mx - (mx - world.x) * (newScale / oldScale)
        world.y = my - (my - world.y) * (newScale / oldScale)
        world.scale.set(newScale)
        if (scene.current) scene.current.scale = newScale
      }, { passive: false })

      const initialScale = Math.min(root.clientWidth / width, .85)
      world.scale.set(initialScale)
      world.position.set(20, 25)
      scene.current = { app, world, nodeGroups, linkGraphics, positions, scale: initialScale }
      setStatus('ready')
      } catch (error) {
        console.error('Atlas renderer unavailable', error)
        setStatus('failed')
      }
    }
    init()
    return () => { disposed = true; scene.current = null; if (app.renderer) app.destroy(true) }
  }, [nodes, relationships])

  useEffect(() => {
    const current = scene.current
    if (!current) return
    const lineage = getLineage(selectedId, relationships)
    current.nodeGroups.forEach((group, id) => {
      const node = nodes.find((entry) => entry.id === id)!
      const selected = id === selectedId
      const related = !trace || lineage.related.has(id)
      group.alpha = related ? 1 : .16
      const marker = group.getChildByLabel('marker') as Graphics
      marker.clear().circle(0, 0, selected ? 13 : node.kind === 'artist' ? 8 : 6).fill({ color: branches[node.branch].color, alpha: selected ? .2 : .08 })
        .circle(0, 0, selected ? 6 : node.kind === 'artist' ? 4 : 3).fill(branches[node.branch].color)
        .circle(0, 0, selected ? 12 : node.kind === 'artist' ? 7 : 6).stroke({ color: branches[node.branch].color, alpha: selected ? 1 : .45, width: 1 })
      const label = group.getChildByLabel('label') as Text
      label.style.fill = selected ? 0xffffff : 0xc4c7c0
      label.style.fontSize = selected ? 14 : node.kind === 'artist' ? 12 : 10
    })
    current.linkGraphics.forEach((graphic, relationship) => {
      const enabled = relationshipTypes.has(relationship.type)
      const active = relationship.from === selectedId || relationship.to === selectedId
      const inLineage = lineage.related.has(relationship.from) && lineage.related.has(relationship.to)
      graphic.alpha = enabled && (!trace || inLineage) ? 1 : .05
      graphic.tint = active ? 0xf2ffb8 : relationship.confidence === 'editorial' ? 0x8b7583 : 0x6d827c
    })
  }, [selectedId, trace, relationshipTypes, nodes, relationships])

  useEffect(() => {
    const current = scene.current
    if (!current || !cameraRequest?.ids.length) return
    const points = cameraRequest.ids.map((id) => current.positions.get(id)).filter(Boolean) as { x: number; y: number }[]
    if (!points.length) return
    const centerX = points.reduce((sum, point) => sum + point.x, 0) / points.length
    const centerY = points.reduce((sum, point) => sum + point.y, 0) / points.length
    const scale = Math.max(.55, Math.min(1.05, current.app.screen.width / 1100))
    current.world.scale.set(scale)
    current.world.position.set(current.app.screen.width / 2 - centerX * scale, current.app.screen.height / 2 - centerY * scale)
  }, [cameraRequest])

  const zoom = (factor: number) => {
    const current = scene.current
    if (!current) return
    const next = Math.max(.45, Math.min(2.2, current.world.scale.x * factor))
    current.world.scale.set(next)
  }
  const reset = () => {
    const current = scene.current
    if (!current || !host.current) return
    const scale = Math.min(host.current.clientWidth / 1600, .85)
    current.world.scale.set(scale)
    current.world.position.set(20, 25)
  }

  return <div className="atlas-canvas-wrap">
    <div className="canvas-host" ref={host} aria-hidden="true" />
    {status === 'loading' ? <div className="atlas-status"><span>INITIALIZING LINEAGE FIELD</span></div> : null}
    {status === 'failed' ? <div className="atlas-status"><span>VISUAL FIELD UNAVAILABLE</span><p>Use the complete accessible signal index below.</p><a href="#archive">OPEN SIGNAL INDEX ↓</a></div> : null}
    {status === 'ready' ? <div className="zoom-controls"><button onClick={() => zoom(1.2)} aria-label="Zoom in">+</button><button onClick={() => zoom(.8)} aria-label="Zoom out">−</button><button onClick={reset} aria-label="Reset view">⌂</button></div> : null}
  </div>
}
