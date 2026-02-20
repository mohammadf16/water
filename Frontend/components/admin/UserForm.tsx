
import React, { useState, FormEvent } from 'react';
import { User } from '../../types';

interface FormFieldProps {
    label: string;
    id: string;
    children: React.ReactNode;
    helpText?: string;
}
const FormField: React.FC<FormFieldProps> = ({ label, id, children, helpText }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-200">{label}</label>
        <div className="mt-1">{children}</div>
        {helpText && <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{helpText}</p>}
    </div>
);


interface UserFormProps {
    initialData?: User | null;
    onSubmit: (data: Omit<User, 'id' | 'status'> & { password?: string }) => void;
    onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        email: initialData?.email || '',
        organization: initialData?.organization || '',
        role: initialData?.role || 'Researcher',
        password: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!initialData && formData.password.trim().length < 6) {
            return;
        }
        const payload = {
            name: formData.name,
            email: formData.email,
            organization: formData.organization,
            role: formData.role,
            ...(formData.password.trim() ? { password: formData.password } : {}),
        };
        onSubmit(payload as Omit<User, 'id' | 'status'> & { password?: string });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 text-gray-900 dark:text-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                <FormField label="Full Name" id="name">
                    <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                </FormField>
                <FormField label="Email Address" id="email" helpText="Used for login and notifications.">
                    <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                </FormField>
                 <FormField label="Organization" id="organization" helpText="e.g., UOulu, SYKE">
                    <input type="text" name="organization" id="organization" value={formData.organization} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                </FormField>
                 <FormField label="Role" id="role">
                    <select name="role" id="role" value={formData.role} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                        <option value="Researcher">Researcher</option>
                        <option value="Admin">Admin</option>
                    </select>
                </FormField>
                <FormField label={initialData ? "New Password (Optional)" : "Password"} id="password" helpText={initialData ? "Leave blank to keep current password." : "Minimum 6 characters."}>
                    <input type="password" name="password" id="password" value={formData.password} onChange={handleChange} required={!initialData} minLength={6} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                </FormField>
            </div>
            
            <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-gray-700 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-btn shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                    Cancel
                </button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                    {initialData ? 'Save Changes' : 'Create User'}
                </button>
            </div>
        </form>
    );
};

export default UserForm;
