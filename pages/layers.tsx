import Layout from '../components/Layout'
import MapView from '../components/MapView'

export default function Layers() {
	return (
		<Layout>
			<h1>Couches</h1>
			<p className="muted">Superpose l'indice H sur la carte. Les couches PACE/MODIS/SST/SWOT seront ajoutées ensuite.</p>
			<MapView />
		</Layout>
	)
}

