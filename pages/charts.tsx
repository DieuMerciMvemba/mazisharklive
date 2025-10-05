import Layout from '../components/Layout'
import dynamic from 'next/dynamic'
import { useEffect, useMemo, useState } from 'react'

const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false })
const LineChart = dynamic(() => import('recharts').then(m => m.LineChart), { ssr: false })
const Line = dynamic(() => import('recharts').then(m => m.Line), { ssr: false })
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false })
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false })
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false })
const CartesianGrid = dynamic(() => import('recharts').then(m => m.CartesianGrid), { ssr: false })

export default function Charts() {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000'
    const [latMean, setLatMean] = useState<number[]>([])
    const [latAxis, setLatAxis] = useState<number[]>([])

    useEffect(() => {
        async function load() {
            try {
                const r = await fetch(`${apiBase}/series?agg=lat_mean`)
                if (!r.ok) throw new Error('series failed')
                const j = await r.json()
                setLatMean(j.H)
                setLatAxis(j.lat)
            } catch (e) { console.error(e) }
        }
        load()
    }, [apiBase])

    const data = useMemo(() => latAxis.map((lat, i) => ({ lat, H: latMean[i] })), [latAxis, latMean])

    return (
        <Layout>
            <h1>Graphiques d'anomalies / séries H</h1>
            <div className="panel" style={{ height: 360 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="lat" stroke="#9bb0d1" />
                        <YAxis stroke="#9bb0d1" />
                        <Tooltip />
                        <Line type="monotone" dataKey="H" stroke="#36d1dc" dot={false} name="H (moyenne par latitude)" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <p className="muted">Ces séries proviennent de l'endpoint `/series?agg=lat_mean` (moyenne latitudinale de H).</p>
        </Layout>
    )
}

