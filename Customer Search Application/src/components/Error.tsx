// src/components/Loading.tsx
export const Loading = () => <div className="p-4">Loading...</div>;

// src/components/Error.tsx
export const ErrorBox: React.FC<{ message?: string }> = ({ message }) => (
  <div className="p-4 bg-red-50 text-red-700 rounded">{message ?? 'Something went wrong'}</div>
);
