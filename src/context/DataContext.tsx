import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import patientsSeed from '../data/patients.json';
import doctorsSeed from '../data/doctors.json';
import appointmentsSeed from '../data/appointments.json';
import inventorySeed from '../data/inventory.json';
import recordsSeed from '../data/records.json';
import invoicesSeed from '../data/invoices.json';
import notificationsSeed from '../data/notifications.json';

export type Patient = { id: string; name: string; age: number; gender: string; phone: string; condition: string };
export type Doctor = { id: string; name: string; specialization: string; availability: string };
export type Appointment = { id: string; patientId: string; doctorId: string; date: string; status: 'Booked' | 'Cancelled' | 'Completed' };

export type InventoryItem = { id: string; name: string; type: 'Medicine' | 'Equipment'; stock: number };
export type RecordItem = { id: string; patientId: string; type: 'Prescription' | 'Test' | 'History'; title: string; date: string };
export type Invoice = { id: string; patientId: string; amount: number; date: string; status: 'Paid' | 'Unpaid' };
export type NotificationItem = { id: string; message: string; date: string; severity: 'info' | 'warning' | 'critical' };

type DataContextValue = {
  patients: Patient[];
  addPatient: (p: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, p: Partial<Patient>) => void;
  deletePatient: (id: string) => void;

  doctors: Doctor[];
  addDoctor: (d: Omit<Doctor, 'id'>) => void;
  updateDoctor: (id: string, d: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;

  appointments: Appointment[];
  addAppointment: (a: Omit<Appointment, 'id' | 'status'> & { status?: Appointment['status'] }) => void;
  updateAppointment: (id: string, a: Partial<Appointment>) => void;
  deleteAppointment: (id: string) => void;

  inventory: InventoryItem[];
  records: RecordItem[];
  invoices: Invoice[];
  notifications: NotificationItem[];
};

const DataContext = createContext<DataContextValue | undefined>(undefined);

const uid = () => Math.random().toString(36).slice(2, 9);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [patients, setPatients] = useState<Patient[]>(patientsSeed as Patient[]);
  const [doctors, setDoctors] = useState<Doctor[]>(doctorsSeed as Doctor[]);
  const [appointments, setAppointments] = useState<Appointment[]>(appointmentsSeed as Appointment[]);
  const [inventory] = useState<InventoryItem[]>(inventorySeed as InventoryItem[]);
  const [records] = useState<RecordItem[]>(recordsSeed as RecordItem[]);
  const [invoices] = useState<Invoice[]>(invoicesSeed as Invoice[]);
  const [notifications] = useState<NotificationItem[]>(notificationsSeed as NotificationItem[]);

  const addPatient = (p: Omit<Patient, 'id'>) => setPatients(prev => [...prev, { id: uid(), ...p }]);
  const updatePatient = (id: string, p: Partial<Patient>) => setPatients(prev => prev.map(x => (x.id === id ? { ...x, ...p } : x)));
  const deletePatient = (id: string) => setPatients(prev => prev.filter(x => x.id !== id));

  const addDoctor = (d: Omit<Doctor, 'id'>) => setDoctors(prev => [...prev, { id: uid(), ...d }]);
  const updateDoctor = (id: string, d: Partial<Doctor>) => setDoctors(prev => prev.map(x => (x.id === id ? { ...x, ...d } : x)));
  const deleteDoctor = (id: string) => setDoctors(prev => prev.filter(x => x.id !== id));

  const addAppointment = (a: Omit<Appointment, 'id' | 'status'> & { status?: Appointment['status'] }) =>
    setAppointments(prev => [...prev, { id: uid(), status: a.status ?? 'Booked', ...a } as Appointment]);
  const updateAppointment = (id: string, a: Partial<Appointment>) => setAppointments(prev => prev.map(x => (x.id === id ? { ...x, ...a } : x)));
  const deleteAppointment = (id: string) => setAppointments(prev => prev.filter(x => x.id !== id));

  const value = useMemo<DataContextValue>(
    () => ({
      patients, addPatient, updatePatient, deletePatient,
      doctors, addDoctor, updateDoctor, deleteDoctor,
      appointments, addAppointment, updateAppointment, deleteAppointment,
      inventory, records, invoices, notifications,
    }),
    [patients, doctors, appointments, inventory, records, invoices, notifications]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
};
