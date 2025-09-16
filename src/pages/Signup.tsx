import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { UserRole } from '../context/AuthContext';

const roles: UserRole[] = ['Admin', 'Doctor', 'Patient', 'Staff'];

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState<UserRole>('Patient');
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate('/login');
    }, 600);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-card dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-4 text-center text-xl font-semibold">Signup</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm">Select Role</label>
            <select value={role} onChange={e => setRole(e.target.value as UserRole)} className="w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700">
              {roles.map(r => (
                <option key={r} value={r} className="text-gray-900">
                  {r}
                </option>
              ))}
            </select>
          </div>
          <button disabled={loading} className="w-full rounded-md bg-primary px-4 py-2 text-white hover:opacity-95 disabled:opacity-50">
            {loading ? 'Creating…' : 'Create Account'}
          </button>
          <p className="text-center text-sm text-gray-600 dark:text-gray-300">
            Have an account? <Link to="/login" className="text-primary">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
