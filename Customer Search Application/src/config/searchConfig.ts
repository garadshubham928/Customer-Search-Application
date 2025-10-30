// src/config/searchConfig.ts
import type { FieldConfig } from './types';

export const searchConfig = {
  fields: {
    firstName: {
      key: 'firstName',
      uiType: 'input',
      label: 'First Name',
      placeholder: 'Enter first name',
      renderOrder: 1
    },
    lastName: {
      key: 'lastName',
      uiType: 'input',
      label: 'Last Name',
      placeholder: 'Enter last name',
      renderOrder: 2
    },
    dateOfBirth: {
      key: 'dateOfBirth',
      uiType: 'date',
      label: 'Date of Birth',
      placeholder: '',
      renderOrder: 3
    }
  } as Record<string, FieldConfig>
};

export type SearchConfig = typeof searchConfig;
