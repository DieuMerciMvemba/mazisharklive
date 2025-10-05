import Layout from '../components/Layout'
import { useState } from 'react'

export default function Predict() {
	const [lat, setLat] = useState('0')
	const [lon, setLon] = useState('0')
	const [result, setResult] = useState<any>(null)
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'

	const submit = async (e: React.FormEvent) => {
		e.preventDefault()
		const r = await fetch(`${apiBase}/predict?lat=${lat}&lon=${lon}`)
		const j = await r.json()
		setResult(j)
	}

	return (
		<Layout>
			<h1>Prédiction au point</h1>
			<div className="panel">
				<form onSubmit={submit} style={{ display: 'flex', gap: 12, alignItems: 'end' }}>
					<label>
						<span className="muted">Latitude</span>
						<input value={lat} onChange={e => setLat(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #2a3553', background: '#0b1221', color: 'white' }} />
					</label>
					<label>
						<span className="muted">Longitude</span>
						<input value={lon} onChange={e => setLon(e.target.value)} style={{ padding: 8, borderRadius: 8, border: '1px solid #2a3553', background: '#0b1221', color: 'white' }} />
					</label>
					<button className="button" type="submit">Prédire H</button>
				</form>
				{result && (
					<div style={{ marginTop: 12 }}>
						<p className="muted">H: {Number.isFinite(result.H) ? result.H.toFixed(3) : 'NaN'}</p>
						<p className="muted">Indices grille: i={result.i}, j={result.j}</p>
					</div>
				)}
			</div>
		</Layout>
	)
}

