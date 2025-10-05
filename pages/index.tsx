import Layout from '../components/Layout'
import MapView from '../components/MapView'

export default function Home() {
	return (
		<Layout>
			<div className="hero">
				<div>
					<h1>Zones probables d'alimentation des requins</h1>
					<p className="muted">Visualisation de l'indice H(x,y) construit à partir de PACE, MODIS, SWOT et SST.</p>
				</div>
				<div>
					<img src="/logo.png" alt="MaziShark" style={{ maxWidth: '240px', width: '100%' }} />
				</div>
			</div>
			<MapView />
		</Layout>
	)
}

