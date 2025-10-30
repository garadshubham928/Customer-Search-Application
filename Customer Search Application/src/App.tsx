// src/App.tsx
import React, { useState } from 'react';
import { ConfigDrivenSearchForm } from './components/ConfigDrivenSearchForm';
import { ResultsTable } from './components/ResultsTable';
import { Loading } from './components/Loading';
import { ErrorBox } from './components/Error';
import { searchCustomers } from './api/api';
import type { Customer } from './types/models'; // ✅ FIXED LINE

export default function App() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  async function handleSearch(filters: Record<string, any>) {
    setLoading(true);
    setError(undefined);
    try {
      const res = await searchCustomers(filters);
      setCustomers(res);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold">Customer Search</h1>
        <ConfigDrivenSearchForm onSearch={handleSearch} />
        {loading && <Loading />}
        {error && <ErrorBox message={error} />}
        {!loading && !error && <ResultsTable customers={customers} />}
      </div>
    </div>
  );
}
