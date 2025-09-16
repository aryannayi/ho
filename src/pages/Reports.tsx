import Card from '../components/Card';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Jan', appts: 30 },
  { name: 'Feb', appts: 45 },
  { name: 'Mar', appts: 40 },
  { name: 'Apr', appts: 60 },
  { name: 'May', appts: 55 },
  { name: 'Jun', appts: 70 },
];

const pie = [
  { name: 'Cardiology', value: 30 },
  { name: 'Neurology', value: 20 },
  { name: 'General', value: 50 },
];

const COLORS = ['#2563eb', '#10b981', '#f59e0b'];

export default function Reports() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="Appointments Over Time">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="appts" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card title="Specialization Distribution">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pie} dataKey="value" nameKey="name" outerRadius={90} fill="#8884d8" label>
                {pie.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
