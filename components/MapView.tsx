import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'

const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false })
const ImageOverlay = dynamic(() => import('react-leaflet').then(m => m.ImageOverlay), { ssr: false })
const LayersControl = dynamic(() => import('react-leaflet').then(m => m.LayersControl), { ssr: false })

type Meta = {
	path: string
	lat: { size: number; min: number; max: number }
	lon: { size: number; min: number; max: number }
}

export default function MapView() {
	const [meta, setMeta] = useState<Meta | null>(null)
	const [imgUrl, setImgUrl] = useState<string | null>(null)
	const [opacity, setOpacity] = useState(0.75)
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'

	useEffect(() => {
		async function load() {
			try {
				const r = await fetch(`${apiBase}/meta`)
				if (!r.ok) throw new Error('meta failed')
				const m: Meta = await r.json()
				setMeta(m)
				setImgUrl(`${apiBase}/map?ts=${Date.now()}`)
			} catch (e) {
				console.error(e)
			}
		}
		load()
	}, [apiBase])

	const bounds = useMemo(() => {
		if (!meta) return undefined
		const south = Math.min(meta.lat.min, meta.lat.max)
		const north = Math.max(meta.lat.min, meta.lat.max)
		const west = Math.min(meta.lon.min, meta.lon.max)
		const east = Math.max(meta.lon.min, meta.lon.max)
		return [ [south, west], [north, east] ] as [[number, number], [number, number]]
	}, [meta])

	const handleDownload = () => {
		const a = document.createElement('a')
		a.href = `${apiBase}/map?download=1&ts=${Date.now()}`
		a.download = 'mazishark_map.png'
		a.click()
	}

	return (
		<div className="panel">
			<div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
				<button className="button" onClick={handleDownload}>Télécharger la carte</button>
				<label className="muted">Opacité H: {Math.round(opacity*100)}%</label>
				<input type="range" min={0.2} max={1} step={0.05} value={opacity} onChange={e => setOpacity(parseFloat(e.target.value))} />
			</div>
			{bounds && (
				<MapContainer bounds={bounds} style={{ height: 500, width: '100%' }}>
					<TileLayer
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					/>
					{imgUrl && (
						<ImageOverlay url={imgUrl} bounds={bounds} opacity={opacity} />
					)}
				</MapContainer>
			)}
			{!bounds && <p className="muted">Chargement des métadonnées…</p>}
		</div>
	)
}

