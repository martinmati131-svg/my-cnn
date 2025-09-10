
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ChartDataPoint } from '../types';

interface ConvolutionChartProps {
  data: ChartDataPoint[];
}

export const ConvolutionChart: React.FC<ConvolutionChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
        <XAxis 
          dataKey="index" 
          stroke="#94a3b8" 
          label={{ value: 'n (index)', position: 'insideBottom', offset: -10, fill: '#94a3b8' }}
        />
        <YAxis stroke="#94a3b8" />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(30, 41, 59, 0.8)',
            borderColor: '#475569',
            borderRadius: '0.5rem',
          }}
          labelStyle={{ color: '#cbd5e1' }}
          itemStyle={{ fontWeight: 'bold' }}
        />
        <Legend wrapperStyle={{ color: "#cbd5e1" }} />
        <Line
          type="monotone"
          dataKey="f"
          name="f(n)"
          stroke="#0ea5e9" // sky-500
          strokeWidth={2}
          dot={{ r: 4, fill: '#0ea5e9' }}
          connectNulls
        />
        <Line
          type="monotone"
          dataKey="g"
          name="g(n)"
          stroke="#a78bfa" // violet-400
          strokeWidth={2}
          dot={{ r: 4, fill: '#a78bfa' }}
          connectNulls
        />
        <Line
          type="monotone"
          dataKey="result"
          name="(f * g)(n)"
          stroke="#f472b6" // pink-400
          strokeWidth={3}
          dot={{ r: 4, fill: '#f472b6' }}
          activeDot={{ r: 8 }}
          connectNulls
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
