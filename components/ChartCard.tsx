
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { CostDataPoint, UsageDataPoint } from '../types';

interface ChartCardProps {
  title: string;
  data: CostDataPoint[] | UsageDataPoint[];
  type: 'line' | 'bar';
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981'];

const ChartCard: React.FC<ChartCardProps> = ({ title, data, type }) => {
  return (
    <div className="bg-gray-800 border border-gray-700/50 p-4 sm:p-6 rounded-xl shadow-lg h-96">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height="100%">
        {type === 'line' ? (
          <LineChart data={data as UsageDataPoint[]} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey="name" stroke="#a0aec0" />
            <YAxis stroke="#a0aec0" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4a5568' }} />
            <Legend />
            <Line type="monotone" dataKey="CPU %" stroke="#3b82f6" strokeWidth={2} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="Memory %" stroke="#8b5cf6" strokeWidth={2} />
          </LineChart>
        ) : (
          <BarChart data={data as CostDataPoint[]} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" />
            <XAxis dataKey="name" stroke="#a0aec0" />
            <YAxis stroke="#a0aec0" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #4a5568' }} cursor={{fill: 'rgba(107, 114, 128, 0.2)'}} />
            <Bar dataKey="cost" name="Cost ($)" fill="#8884d8">
                 {(data as CostDataPoint[]).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Bar>
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default ChartCard;
