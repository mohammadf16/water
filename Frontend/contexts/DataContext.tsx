import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { Setup, Upload, User } from '../types';
import { mockSetups, mockUploads, mockUsers } from '../data/mockData';

interface ImportResult {
  success: boolean;
  imported: number;
  updated: number;
  skipped: number;
  errors: string[];
}

type UserUpsert = Omit<User, 'id' | 'status'> & { password?: string };
type UserProfileUpdate = Pick<User, 'name' | 'email' | 'organization'>;

interface DataContextType {
  users: User[];
  setups: Setup[];
  uploads: Upload[];
  getSetupsForUser: (email: string) => Setup[];
  getUploadsForUser: (email: string) => Upload[];
  getUserById: (id: number) => User | undefined;
  getSetupById: (id: number) => Setup | undefined;
  getUploadById: (id: number) => Upload | undefined;
  createOrUpdateUser: (user: UserUpsert, editingId?: number) => void;
  updateOwnProfile: (userId: number, profile: UserProfileUpdate) => { ok: boolean; error?: string };
  changeOwnPassword: (userId: number, currentPassword: string, nextPassword: string) => { ok: boolean; error?: string };
  deleteUser: (id: number) => void;
  createOrUpdateSetup: (setup: Omit<Setup, 'id' | 'totalUploads' | 'lastUpload' | 'validUploads' | 'invalidUploads' | 'processingUploads' | 'totalSize'>, editingId?: number) => void;
  deleteSetup: (id: number) => void;
  deleteUpload: (id: number) => void;
  uploadFile: (setupId: number, file: File, notes: string, uploadedBy: string) => Promise<Upload>;
  importTemplate: (file: File, overrideExisting: boolean) => Promise<ImportResult>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const nowString = () =>
  new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

const toSizeLabel = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [setups, setSetups] = useState<Setup[]>(mockSetups);
  const [uploads, setUploads] = useState<Upload[]>(mockUploads);

  const getSetupsForUser = useCallback(
    (email: string) => setups.filter(s => s.contactPerson === email),
    [setups]
  );

  const getUploadsForUser = useCallback(
    (email: string) => uploads.filter(u => u.uploadedBy === email),
    [uploads]
  );

  const getSetupById = useCallback((id: number) => setups.find(s => s.id === id), [setups]);
  const getUploadById = useCallback((id: number) => uploads.find(u => u.id === id), [uploads]);
  const getUserById = useCallback((id: number) => users.find(u => u.id === id), [users]);

  const createOrUpdateUser = useCallback((userData: UserUpsert, editingId?: number) => {
    if (editingId) {
      setUsers(prev =>
        prev.map(u => {
          if (u.id !== editingId) return u;
          const nextPassword = userData.password && userData.password.trim() !== '' ? userData.password : u.password;
          return { ...u, ...userData, password: nextPassword };
        })
      );
      return;
    }
    const password = userData.password && userData.password.trim() !== '' ? userData.password : 'changeme123';
    setUsers(prev => [{ ...userData, password, id: Date.now(), status: 'Active' }, ...prev]);
  }, []);

  const updateOwnProfile = useCallback((userId: number, profile: UserProfileUpdate) => {
    const normalizedEmail = profile.email.trim().toLowerCase();
    if (!normalizedEmail) return { ok: false, error: 'Email is required.' };
    const duplicate = users.some(u => u.id !== userId && u.email.toLowerCase() === normalizedEmail);
    if (duplicate) return { ok: false, error: 'Email already exists.' };

    const previousUser = users.find(u => u.id === userId);
    if (!previousUser) return { ok: false, error: 'User not found.' };

    setUsers(prev =>
      prev.map(u =>
        u.id === userId
          ? { ...u, name: profile.name.trim(), organization: profile.organization.trim(), email: normalizedEmail }
          : u
      )
    );

    if (previousUser.email !== normalizedEmail) {
      setSetups(prev =>
        prev.map(s => (s.contactPerson === previousUser.email ? { ...s, contactPerson: normalizedEmail } : s))
      );
      setUploads(prev =>
        prev.map(u => (u.uploadedBy === previousUser.email ? { ...u, uploadedBy: normalizedEmail } : u))
      );
    }

    return { ok: true };
  }, [users]);

  const changeOwnPassword = useCallback((userId: number, currentPassword: string, nextPassword: string) => {
    const user = users.find(u => u.id === userId);
    if (!user) return { ok: false, error: 'User not found.' };
    if (user.password !== currentPassword) return { ok: false, error: 'Current password is incorrect.' };
    if (nextPassword.trim().length < 6) return { ok: false, error: 'New password must be at least 6 characters.' };

    setUsers(prev => prev.map(u => (u.id === userId ? { ...u, password: nextPassword } : u)));
    return { ok: true };
  }, [users]);

  const deleteUser = useCallback((id: number) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  }, []);

  const createOrUpdateSetup = useCallback((setupData: Omit<Setup, 'id' | 'totalUploads' | 'lastUpload' | 'validUploads' | 'invalidUploads' | 'processingUploads' | 'totalSize'>, editingId?: number) => {
    if (editingId) {
      setSetups(prev => prev.map(s => (s.id === editingId ? { ...s, ...setupData } : s)));
      return;
    }
    setSetups(prev => [
      {
        ...setupData,
        id: Date.now(),
        totalUploads: 0,
        lastUpload: null,
        validUploads: 0,
        invalidUploads: 0,
        processingUploads: 0,
        totalSize: '0 MB',
      },
      ...prev,
    ]);
  }, []);

  const deleteSetup = useCallback((id: number) => {
    setSetups(prev => prev.filter(s => s.id !== id));
    setUploads(prev => prev.filter(u => u.setupId !== id));
  }, []);

  const deleteUpload = useCallback((id: number) => {
    setUploads(prev => prev.filter(u => u.id !== id));
  }, []);

  const uploadFile = useCallback(async (setupId: number, file: File, notes: string, uploadedBy: string) => {
    const setup = setups.find(s => s.id === setupId);
    if (!setup) {
      throw new Error('Setup not found');
    }

    await new Promise(resolve => setTimeout(resolve, 1200));

    const lowerName = file.name.toLowerCase();
    const invalid = lowerName.includes('invalid') || lowerName.includes('error') || lowerName.includes('jan30');
    const warningsOnly = lowerName.includes('warn') || lowerName.includes('warning');

    const errors = invalid
      ? [
          { row: 23, column: 'temperature', value: '65.2', expected: '< 60', message: 'Exceeds maximum value' },
          { row: 89, column: 'humidity', value: '', expected: 'Not empty', message: 'Missing humidity value' },
        ]
      : [];

    const warnings = !invalid && warningsOnly
      ? [{ row: 45, column: 'temperature', value: '58.5', expected: '< 60', message: 'Value close to threshold' }]
      : [];

    const totalRows = 288;
    const validRows = invalid ? totalRows - errors.length : totalRows;
    const upload: Upload = {
      id: Date.now(),
      setupId,
      setupName: `${setup.supersite} - ${setup.sensorLabel}`,
      filename: file.name,
      date: nowString(),
      status: invalid ? 'Invalid' : 'Valid',
      size: toSizeLabel(file.size),
      totalRows,
      validRows,
      invalidRows: totalRows - validRows,
      warningsCount: warnings.length,
      errorsCount: errors.length,
      uploadedBy,
      notes,
      timeline: [
        { step: 'Uploaded', timestamp: nowString(), completed: true },
        { step: 'Validated', timestamp: nowString(), completed: true },
        { step: 'Processed', timestamp: nowString(), completed: !invalid },
        { step: 'Published', timestamp: invalid ? '' : nowString(), completed: !invalid },
      ],
      errors,
      warnings,
    };

    setUploads(prev => [upload, ...prev]);
    setSetups(prev =>
      prev.map(s =>
        s.id === setupId
          ? {
              ...s,
              totalUploads: s.totalUploads + 1,
              lastUpload: upload.date,
              validUploads: s.validUploads + (upload.status === 'Valid' ? 1 : 0),
              invalidUploads: s.invalidUploads + (upload.status === 'Invalid' ? 1 : 0),
              totalSize: s.totalSize,
            }
          : s
      )
    );

    return upload;
  }, [setups]);

  const importTemplate = useCallback(async (file: File, overrideExisting: boolean) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    const ext = file.name.toLowerCase();

    if (!(ext.endsWith('.xlsx') || ext.endsWith('.xls'))) {
      return {
        success: false,
        imported: 0,
        updated: 0,
        skipped: 0,
        errors: ['Unsupported file format. Please upload .xlsx or .xls'],
      };
    }

    const result: ImportResult = {
      success: true,
      imported: overrideExisting ? 12 : 18,
      updated: overrideExisting ? 6 : 0,
      skipped: 3,
      errors: ['Row 10: Missing contact_person_email', 'Row 23: Invalid coordinate format'],
    };

    return result;
  }, []);

  const value = useMemo(
    () => ({
      users,
      setups,
      uploads,
      getSetupsForUser,
      getUploadsForUser,
      getUserById,
      getSetupById,
      getUploadById,
      createOrUpdateUser,
      updateOwnProfile,
      changeOwnPassword,
      deleteUser,
      createOrUpdateSetup,
      deleteSetup,
      deleteUpload,
      uploadFile,
      importTemplate,
    }),
    [
      users,
      setups,
      uploads,
      getSetupsForUser,
      getUploadsForUser,
      getUserById,
      getSetupById,
      getUploadById,
      createOrUpdateUser,
      updateOwnProfile,
      changeOwnPassword,
      deleteUser,
      createOrUpdateSetup,
      deleteSetup,
      deleteUpload,
      uploadFile,
      importTemplate,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
