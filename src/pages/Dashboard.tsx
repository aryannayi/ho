import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { role } = useAuth();
  const { patients, doctors, appointments } = useData();

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card title="Patients">
          <p className="text-3xl font-bold">{patients.length}</p>
        </Card>
        <Card title="Doctors">
          <p className="text-3xl font-bold">{doctors.length}</p>
        </Card>
        <Card title="Appointments">
          <p className="text-3xl font-bold">{appointments.length}</p>
        </Card>
        <Card title="Role">
          <p className="text-2xl font-semibold">{role ?? 'Guest'}</p>
        </Card>
      </div>

      <Card title="Quick Links">
        <div className="flex flex-wrap gap-3">
          <Link to="/patients" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">Manage Patients</Link>
          <Link to="/doctors" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">Manage Doctors</Link>
          <Link to="/appointments" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">Appointments</Link>
          <Link to="/reports" className="rounded-md border px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-800">Reports</Link>
        </div>
      </Card>

      <Card title="Charts">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="h-64 rounded-lg bg-gray-100 dark:bg-gray-800" />
          <div className="h-64 rounded-lg bg-gray-100 dark:bg-gray-800" />
        </div>
      </Card>
    </div>
  );
}
