import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { MonthlySummary } from '../types/summary';

const monthNames = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

interface RevenueChartProps {
  data: MonthlySummary[]
}

// #endregion
const RevenueChart = ({ data }: RevenueChartProps) => {

  const chartData = data.map((item) => ({
    name: monthNames[item.month - 1],
    Receita: item.income,
    Despesa: item.expenses
  }))

  return (
    <ResponsiveContainer width="95%" height="80%">
      <BarChart
        className='bg-[#1a1a1a]'
        style={{ aspectRatio: 1.618 }}
        responsive
        data={chartData}
        margin={{
          top: 5,
          right: 0,
          left: 0,
          bottom: 5,
        }}
        barSize={40}
      >
        <XAxis dataKey="name" />
        <YAxis width="auto" />
        <Tooltip
          cursor={{ fill: 'transparent' }}
          contentStyle={{
            backgroundColor: '#1a1a1a',
            border: '0.5px solid #2a2a2a',
            borderRadius: '8px',
            color: '#f5f5f5'
          }}
        />
        <Legend />
        <Bar dataKey="Receita" fill="#22c55e" radius={[10, 10, 0, 0]} />
        <Bar dataKey="Despesa" fill="#ef4444" radius={[10, 10, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RevenueChart;