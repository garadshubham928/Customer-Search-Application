// src/components/FieldRenderer.tsx
import React from 'react';
import type { FieldConfig } from '../config/types';

interface Props {
  config: FieldConfig;
  value: any;
  onChange: (key: string, value: any) => void;
}

export const FieldRenderer: React.FC<Props> = ({ config, value, onChange }) => {
  const { uiType, key, label, placeholder, options } = config;

  if (uiType === 'input') {
    return (
      <div className="flex flex-col">
        <label className="text-sm font-medium mb-1">{label}</label>
        <input
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(key, e.target.value)}
          className="border rounded p-2"
        />
      </div>
    );
  }

  if (uiType === 'date') {
    return (
      <div className="flex flex-col">
        <label className="text-sm font-medium mb-1">{label}</label>
        <input
          type="date"
          value={value ?? ''}
          onChange={(e) => onChange(key, e.target.value)}
          className="border rounded p-2"
        />
      </div>
    );
  }

  if (uiType === 'select') {
    return (
      <div className="flex flex-col">
        <label className="text-sm font-medium mb-1">{label}</label>
        <select
          value={value ?? ''}
          onChange={(e) => onChange(key, e.target.value)}
          className="border rounded p-2"
        >
          <option value="">--</option>
          {options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  // fallback
  return null;
};
