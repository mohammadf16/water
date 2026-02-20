
export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'Researcher' | 'Admin';
  organization: string;
  status: 'Active' | 'Inactive';
}

export interface Parameter {
  name: string;
  unit: string;
  min: number | null;
  max: number | null;
  description: string;
}

export interface Setup {
  id: number;
  supersite: string;
  sensorLabel: string;
  coordinates: string;
  altitude: string;
  crs: string;
  manufacturer: string;
  model: string;
  category: string;
  parameters: Parameter[];
  format: string;
  resolution: string;
  timezone: string;
  isActive: boolean;
  totalUploads: number;
  lastUpload: string | null;
  validUploads: number;
  invalidUploads: number;
  processingUploads: number;
  totalSize: string;
  contactPerson: string;
}

export type UploadStatus = 'Valid' | 'Invalid' | 'Processing';

export interface Upload {
  id: number;
  setupId: number;
  setupName: string;
  filename: string;
  date: string;
  status: UploadStatus;
  size: string;
  totalRows: number;
  validRows: number;
  invalidRows: number;
  warningsCount: number;
  errorsCount: number;
  uploadedBy: string;
  notes?: string;
  timeline: { step: string; timestamp: string; completed: boolean }[];
  errors: { row: number; column: string; value: string; expected: string; message: string }[];
  warnings: { row: number; column: string; value: string; expected: string; message: string }[];
}
