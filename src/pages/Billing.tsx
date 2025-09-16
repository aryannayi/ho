import Card from '../components/Card';
import { useData } from '../context/DataContext';

export default function Billing() {
  const { invoices, patients } = useData();

  const download = (id: string) => {
    const invoice = invoices.find(i => i.id === id);
    if (!invoice) return;
    const blob = new Blob([JSON.stringify(invoice, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `invoice-${id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const printInvoice = (id: string) => {
    const invoice = invoices.find(i => i.id === id);
    if (!invoice) return;
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`<pre>${JSON.stringify(invoice, null, 2)}</pre>`);
    w.print();
  };

  return (
    <Card title="Billing">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b dark:border-gray-800">
              <th className="p-2">Invoice</th>
              <th className="p-2">Patient</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map(i => (
              <tr key={i.id} className="border-b last:border-0 dark:border-gray-800">
                <td className="p-2">{i.id}</td>
                <td className="p-2">{patients.find(p => p.id === i.patientId)?.name}</td>
                <td className="p-2">₹{i.amount}</td>
                <td className="p-2">{i.status}</td>
                <td className="p-2 space-x-2">
                  <button className="rounded border px-2 py-1 text-xs" onClick={() => download(i.id)}>Download</button>
                  <button className="rounded border px-2 py-1 text-xs" onClick={() => printInvoice(i.id)}>Print</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
