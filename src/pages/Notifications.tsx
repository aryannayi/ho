import Card from '../components/Card';
import { useData } from '../context/DataContext';

export default function Notifications() {
  const { notifications } = useData();
  return (
    <Card title="Notifications">
      <ul className="space-y-2">
        {notifications.map(n => (
          <li key={n.id} className="rounded-md border border-gray-200 p-3 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <span className="text-sm">{n.message}</span>
              <span className={`text-xs ${n.severity === 'critical' ? 'text-red-500' : n.severity === 'warning' ? 'text-yellow-600' : 'text-gray-500'}`}>{n.severity}</span>
            </div>
            <div className="text-xs text-gray-500">{n.date}</div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
