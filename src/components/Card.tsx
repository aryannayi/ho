import { ReactNode } from 'react';

export default function Card({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-card dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-3 flex items-center justify-between">
        {title && <h3 className="text-base font-semibold">{title}</h3>}
        {actions}
      </div>
      {children}
    </div>
  );
}
