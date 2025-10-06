import Layout from '../components/Layout'
import FinAI from '../components/FinAI'

export default function About() {
	return (
		<Layout>
			<h1>À propos de MaziShark</h1>
			<div className="panel">
				<p>MaziShark aide à visualiser les zones probables d'alimentation des requins en combinant des données satellites (PACE, MODIS, SWOT, SST).</p>
				<p className="muted">Fin AI, un assistant virtuel qui répond à vos questions sur les requins et leur écosystème.</p>
			</div>
			<FinAI />
		</Layout>
	)
}

