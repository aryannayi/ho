import { FormEvent, useMemo, useState } from 'react';
import Card from '../components/Card';
import { useData } from '../context/DataContext';
import type { Patient } from '../context/DataContext';

export default function Patients() {
  const { patients, addPatient, updatePatient, deletePatient } = useData();
  const [query, setQuery] = useState('');
  const [form, setForm] = useState<Omit<Patient, 'id'>>({ name: '', age: 0, gender: 'Other' as any, phone: '', condition: '' });
  const [editing, setEditing] = useState<string | null>(null);

  const filtered = useMemo(() => patients.filter(p => p.name.toLowerCase().includes(query.toLowerCase())), [patients, query]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (editing) {
      updatePatient(editing, form);
      setEditing(null);
    } else {
      addPatient(form);
    }
    setForm({ name: '', age: 0, gender: 'Other' as any, phone: '', condition: '' });
  };

  return (
    <div className="space-y-4">
      <Card title="Patients" actions={<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search…" className="rounded-md border border-gray-300 bg-transparent px-3 py-1.5 text-sm dark:border-gray-700" /> }>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b dark:border-gray-800">
                <th className="p-2">Name</th>
                <th className="p-2">Age</th>
                <th className="p-2">Gender</th>
                <th className="p-2">Phone</th>
                <th className="p-2">Condition</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b last:border-0 dark:border-gray-800">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.age}</td>
                  <td className="p-2">{p.gender}</td>
                  <td className="p-2">{p.phone}</td>
                  <td className="p-2">{p.condition}</td>
                  <td className="p-2">
                    <div className="flex gap-2">
                      <button className="rounded border px-2 py-1 text-xs" onClick={() => { setEditing(p.id); setForm({ name: p.name, age: p.age, gender: p.gender as any, phone: p.phone, condition: p.condition }); }}>Edit</button>
                      <button className="rounded border px-2 py-1 text-xs text-red-600" onClick={() => deletePatient(p.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title={editing ? 'Update Patient' : 'Add Patient'}>
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <input required placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <input required type="number" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: Number(e.target.value) })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <select value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700">
            <option className="text-gray-900">Male</option>
            <option className="text-gray-900">Female</option>
            <option className="text-gray-900">Other</option>
          </select>
          <input required placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <input required placeholder="Condition" value={form.condition} onChange={e => setForm({ ...form, condition: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700 sm:col-span-2" />
          <div className="sm:col-span-2">
            <button className="rounded-md bg-primary px-4 py-2 text-white">{editing ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </Card>
    </div>
  );
}
