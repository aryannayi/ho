import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Item = ({ to, label }: { to: string; label: string }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${isActive ? 'bg-gray-100 dark:bg-gray-800 font-medium' : ''}`
    }
  >
    {label}
  </NavLink>
);

export default function Sidebar() {
  const { role } = useAuth();
  return (
    <aside className="hidden w-60 shrink-0 border-r border-gray-200 p-3 dark:border-gray-800 lg:block">
      <div className="space-y-1">
        <Item to="/" label="Dashboard" />
        <Item to="/patients" label="Patients" />
        <Item to="/doctors" label="Doctors" />
        <Item to="/appointments" label="Appointments" />
        <Item to="/billing" label="Billing" />
        <Item to="/records" label="Medical Records" />
        <Item to="/inventory" label="Inventory" />
        <Item to="/reports" label="Reports" />
        <Item to="/notifications" label="Notifications" />
        {role === 'Admin' && <Item to="/admin" label="Admin Panel" />}
      </div>
    </aside>
  );
}
