import Card from '../components/Card';
import { useData } from '../context/DataContext';

export default function Records() {
  const { records, patients } = useData();
  return (
    <Card title="Medical Records">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b dark:border-gray-800">
              <th className="p-2">Patient</th>
              <th className="p-2">Type</th>
              <th className="p-2">Title</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id} className="border-b last:border-0 dark:border-gray-800">
                <td className="p-2">{patients.find(p => p.id === r.patientId)?.name}</td>
                <td className="p-2">{r.type}</td>
                <td className="p-2">{r.title}</td>
                <td className="p-2">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
