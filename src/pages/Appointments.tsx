import { FormEvent, useMemo, useState } from 'react';
import Card from '../components/Card';
import { useData } from '../context/DataContext';
import type { Appointment } from '../context/DataContext';

export default function Appointments() {
  const { appointments, addAppointment, updateAppointment, deleteAppointment, patients, doctors } = useData();
  const [query, setQuery] = useState('');
  const [form, setForm] = useState<Omit<Appointment, 'id' | 'status'>>({ patientId: patients[0]?.id ?? '', doctorId: doctors[0]?.id ?? '', date: new Date().toISOString().slice(0, 16) } as any);

  const filtered = useMemo(
    () =>
      appointments.filter(a => a.date.toLowerCase().includes(query.toLowerCase())),
    [appointments, query]
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    addAppointment(form as any);
  };

  return (
    <div className="space-y-4">
      <Card title="Appointments" actions={<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by date…" className="rounded-md border border-gray-300 bg-transparent px-3 py-1.5 text-sm dark:border-gray-700" /> }>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b dark:border-gray-800">
                <th className="p-2">Patient</th>
                <th className="p-2">Doctor</th>
                <th className="p-2">Date</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} className="border-b last:border-0 dark:border-gray-800">
                  <td className="p-2">{patients.find(p => p.id === a.patientId)?.name}</td>
                  <td className="p-2">{doctors.find(d => d.id === a.doctorId)?.name}</td>
                  <td className="p-2">{a.date}</td>
                  <td className="p-2">{a.status}</td>
                  <td className="p-2 space-x-2">
                    <button className="rounded border px-2 py-1 text-xs" onClick={() => updateAppointment(a.id, { status: 'Cancelled' })}>Cancel</button>
                    <button className="rounded border px-2 py-1 text-xs" onClick={() => updateAppointment(a.id, { date: new Date(Date.now() + 3600_000).toISOString() })}>Reschedule +1h</button>
                    <button className="rounded border px-2 py-1 text-xs text-red-600" onClick={() => deleteAppointment(a.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card title="Book Appointment">
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
          <select value={form.patientId} onChange={e => setForm({ ...form, patientId: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700">
            {patients.map(p => (
              <option key={p.id} value={p.id} className="text-gray-900">{p.name}</option>
            ))}
          </select>
          <select value={form.doctorId} onChange={e => setForm({ ...form, doctorId: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700">
            {doctors.map(d => (
              <option key={d.id} value={d.id} className="text-gray-900">{d.name}</option>
            ))}
          </select>
          <input type="datetime-local" value={form.date.slice(0,16)} onChange={e => setForm({ ...form, date: e.target.value })} className="rounded-md border border-gray-300 bg-transparent px-3 py-2 dark:border-gray-700" />
          <div className="sm:col-span-3">
            <button className="rounded-md bg-primary px-4 py-2 text-white">Book</button>
          </div>
        </form>
      </Card>
    </div>
  );
}
