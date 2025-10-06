import Layout from '../components/Layout'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Utiliser dynamic avec un composant simple
const Chart = dynamic(() => import('../components/ChartComponent'), {
  ssr: false,
  loading: () => <p>Chargement du graphique...</p>
});

export default function Charts() {
  const apiBase = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';
  const [latMean, setLatMean] = useState<number[]>([]);
  const [latAxis, setLatAxis] = useState<number[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    async function load() {
      try {
        const r = await fetch(`${apiBase}/series?agg=lat_mean`);
        if (!r.ok) throw new Error('Erreur lors du chargement des données');
        const j = await r.json();
        setLatMean(j.H);
        setLatAxis(j.lat);
      } catch (e) { 
        console.error('Erreur:', e);
      }
    }
    
    load();
  }, [apiBase]);

  if (!isClient) {
    return (
      <Layout>
        <h1>Graphiques d'anomalies / séries H</h1>
        <div className="panel" style={{ height: 360 }}>
          <p>Chargement...</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <h1>Graphiques d'anomalies / séries H</h1>
      <div className="panel" style={{ height: 360 }}>
        <Chart latAxis={latAxis} latMean={latMean} />
      </div>
      <p className="muted">
        Ces séries proviennent de l'endpoint `/series?agg=lat_mean` (moyenne latitudinale de H).
      </p>
    </Layout>
  );
}

