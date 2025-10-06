import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

interface ChartComponentProps {
  latAxis: number[];
  latMean: number[];
}

const ChartComponent: React.FC<ChartComponentProps> = ({ latAxis, latMean }) => {
  // Préparer les données pour le graphique
  const chartData = React.useMemo(() => 
    latAxis.map((lat, i) => ({
      lat: Number(lat.toFixed(2)),
      H: Number(latMean[i]?.toFixed(2)) || 0
    })),
    [latAxis, latMean]
  );

  if (!latAxis.length || !latMean.length) {
    return <p>Chargement des données...</p>;
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" />
        <XAxis 
          dataKey="lat" 
          stroke="#9bb0d1"
          label={{ value: 'Latitude', position: 'insideBottom', offset: -5, fill: '#9bb0d1' }}
        />
        <YAxis 
          stroke="#9bb0d1"
          label={{ value: 'Valeur H', angle: -90, position: 'insideLeft', fill: '#9bb0d1' }}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: '#1a202c', 
            borderColor: '#2d3748',
            color: '#e2e8f0'
          }}
        />
        <Line 
          type="monotone" 
          dataKey="H" 
          stroke="#36d1dc" 
          strokeWidth={2}
          dot={false}
          name="Valeur H"
          activeDot={{ r: 6, fill: '#36d1dc' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ChartComponent;
