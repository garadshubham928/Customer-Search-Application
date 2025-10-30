// src/config/resultsConfig.ts
import type { ResultFieldConfig } from './types';

export const resultsConfig: ResultFieldConfig[] = [
  { key: 'fullName', label: 'Name', renderOrder: 1 },
  { key: 'dateOfBirth', label: 'DOB', renderOrder: 2 },
  { key: 'primaryPhone', label: 'Primary Phone', renderOrder: 3 },
  { key: 'primaryEmail', label: 'Primary Email', renderOrder: 4 }
];
