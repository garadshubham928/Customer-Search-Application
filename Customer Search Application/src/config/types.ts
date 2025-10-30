// src/config/types.ts
export type UiFieldType = 'input' | 'select' | 'date' | 'checkbox';
export interface FieldConfig {
  key: string;
  uiType: UiFieldType;
  label: string;
  placeholder?: string;
  renderOrder?: number;
  options?: { label: string; value: string }[]; // for select
}
export interface ResultFieldConfig {
  key: string; // accepts derived keys like 'fullName', 'primaryPhone'
  label: string;
  renderOrder?: number;
}
