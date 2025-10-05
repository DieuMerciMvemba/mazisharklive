import Layout from '../components/Layout'
import { useEffect, useState } from 'react'

type Stats = { min: number; max: number; mean: number }

export default function Analysis() {
	const [stats, setStats] = useState<Stats | null>(null)
	const [path, setPath] = useState<string | null>(null)
	const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'

	useEffect(() => {
		async function load() {
			try {
				const r = await fetch(`${apiBase}/analyze`)
				if (!r.ok) throw new Error('analyze failed')
				const j = await r.json()
				setStats(j.stats)
				setPath(j.data_path)
			} catch (e) { console.error(e) }
		}
		load()
	}, [apiBase])

	return (
		<Layout>
			<h1>Analyse rapide</h1>
			<div className="panel">
				{stats ? (
					<ul>
						<li>Fichier: {path}</li>
						<li>H min: {stats.min.toFixed(3)}</li>
						<li>H max: {stats.max.toFixed(3)}</li>
						<li>H moyen: {stats.mean.toFixed(3)}</li>
					</ul>
				) : (
					<p className="muted">Chargement…</p>
				)}
			</div>
		</Layout>
	)
}

