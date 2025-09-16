import { FormEvent, useMemo, useState } from 'react';
import Card from '../components/Card';
import { useData } from '../context/DataContext';
import type { Doctor } from '../context/DataContext';

export default function Doctors() {
  const { doctors, addDoctor, updateDoctor, deleteDoctor } = useData();
  const [query, setQuery] = useState('');
  const [form, setForm] = useState<Omit<Doctor, 'id'>>({ name: '', specialization: '', availability: 'Mon-Fri' });
  const [editing, setEditing] = useState<string | null>(null);

  const filtered = useMemo(() => doctors.filter(d => d.name.toLowerCase().includes(query.toLowerCase())), [doctors, query]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateDoctor(editing, form);
      setEditing(null);
    } else {
      addDoctor(form);
    }
    setForm({ name: '', specialization: '', availability: 'Mon-Fri' });
  };

  return (
    <div className="space-y-4">
      <Card title="Doctors" actions={<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search…" className="rounded-md border border-gray-300 bg-transparent px-3 py-1.5 text-sm dark:border-gray-700" /> }>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b dark:border-gray-800">
                <th className="p-2">Name</th>
                <th className="p-2">Specialization</th>
                <th className="p-2">Availability</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id} className="border-b last:border-0 dark:border-gray-800">
                  <td className="p-2">{d.name}</td>
                  <td className="p-2">{d.specialization}</td>
                  <td className="p-2">{d.availability}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <button className="rounded border px-2 py-1 text-xs" onClick={() => { setEditing(d.id); setForm({ name: d.name, specialization: d.specialization, availability: d.availability }); }}>Edit</button>
                      <button className="rounded border px-2 py-1 text-xs text-red-600" onClick={() => deleteDoctor(d.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title={editing ? 'Update Doctor' : 'Add Doctor'}>
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
          <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <input required placeholder="Specialization" value={form.specialization} onChange={e => setForm({ ...form, specialization: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <input required placeholder="Availability" value={form.availability} onChange={e => setForm({ ...form, availability: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <div className="sm:col-span-3">
            <button className="rounded-md bg-primary px-4 py-2 text-white">{editing ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </Card>
    </div>
  );
}
