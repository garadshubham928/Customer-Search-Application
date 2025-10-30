// src/components/ResultsTable.tsx
import React from 'react';
import { resultsConfig } from '../config/resultsConfig';
import type { Customer } from '../types/models';

interface Props {
  customers: Customer[];
}

function getPrimaryPhone(c: Customer) {
  return c.phones.find((p) => p.isPrimary)?.number ?? c.phones[0]?.number ?? '';
}
function getPrimaryEmail(c: Customer) {
  return c.emails.find((e) => e.isPrimary)?.address ?? c.emails[0]?.address ?? '';
}
function getFullName(c: Customer) {
  return `${c.firstName} ${c.lastName}`;
}

export const ResultsTable: React.FC<Props> = ({ customers }) => {
  // sort by renderOrder
  const fields = [...resultsConfig].sort((a, b) => (a.renderOrder || 0) - (b.renderOrder || 0));

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {fields.map((f) => (
              <th key={f.key} className="px-4 py-2 text-left text-sm font-medium text-gray-700">{f.label}</th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {customers.map((c) => (
            <tr key={c.id}>
              {fields.map((f) => {
                let value: string = '';
                if (f.key === 'fullName') value = getFullName(c);
                else if (f.key === 'primaryPhone') value = getPrimaryPhone(c);
                else if (f.key === 'primaryEmail') value = getPrimaryEmail(c);
                else value = (c as any)[f.key] ?? '';
                return <td key={f.key} className="px-4 py-2 text-sm">{value}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
