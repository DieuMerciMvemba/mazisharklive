import Layout from '../components/Layout'
import MaziBot from '../components/MaziBot'

export default function About() {
	return (
		<Layout>
			<h1>À propos de MaziShark</h1>
			<div className="panel">
				<p>MaziShark aide à visualiser les zones probables d'alimentation des requins en combinant des données satellites (PACE, MODIS, SWOT, SST).</p>
				<p className="muted">Bientôt: MaziBot, un chat éducatif qui répond aux questions des lycéens.</p>
			</div>
			<MaziBot />
		</Layout>
	)
}

