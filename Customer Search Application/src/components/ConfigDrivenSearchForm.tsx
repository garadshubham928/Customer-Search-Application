// src/components/ConfigDrivenSearchForm.tsx
import React, { useState } from 'react';
import { FieldRenderer } from './FieldRenderer';
import { searchConfig } from '../config/searchConfig';
import type { Customer } from '../types/models';

interface Props {
  onSearch: (filters: Record<string, any>) => void;
}

export const ConfigDrivenSearchForm: React.FC<Props> = ({ onSearch }) => {
  // initialize state keys from config
  const initState = Object.keys(searchConfig.fields).reduce<Record<string, any>>((acc, k) => {
    acc[k] = '';
    return acc;
  }, {});

  const [form, setForm] = useState(initState);

  function handleChange(key: string, val: any) {
    setForm((s) => ({ ...s, [key]: val }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(form);
  }

  // render fields ordered by renderOrder
  const fieldsArray = Object.values(searchConfig.fields).sort((a, b) => (a.renderOrder || 0) - (b.renderOrder || 0));

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-white shadow rounded">
      {fieldsArray.map((f) => (
        <FieldRenderer key={f.key} config={f} value={form[f.key]} onChange={handleChange} />
      ))}
      <div className="flex items-end">
        <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white">Search</button>
      </div>
    </form>
  );
};
