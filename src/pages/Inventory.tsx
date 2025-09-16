import Card from '../components/Card';
import { useData } from '../context/DataContext';

export default function Inventory() {
  const { inventory } = useData();
  return (
    <Card title="Inventory">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b dark:border-gray-800">
              <th className="p-2">Name</th>
              <th className="p-2">Type</th>
              <th className="p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(i => (
              <tr key={i.id} className="border-b last:border-0 dark:border-gray-800">
                <td className="p-2">{i.name}</td>
                <td className="p-2">{i.type}</td>
                <td className="p-2">{i.stock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
