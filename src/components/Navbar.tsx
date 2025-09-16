import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { role, logout } = useAuth();
  return (
    <div className="sticky top-0 z-40 w-full border-b border-gray-200/60 bg-white/80 backdrop-blur dark:bg-gray-900/70 dark:border-gray-800">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Link to="/" className="font-semibold text-gray-900 dark:text-white">HMS</Link>
          <span className="hidden text-sm text-gray-500 dark:text-gray-400 sm:block">Hospital Management System</span>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={toggleTheme} className="rounded-md border px-3 py-1.5 text-sm shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 border-gray-200 dark:border-gray-700">
            {isDark ? 'Light' : 'Dark'}
          </button>
          {role && (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm text-gray-600 dark:text-gray-300 md:block">{role}</span>
              <button onClick={logout} className="rounded-md bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
