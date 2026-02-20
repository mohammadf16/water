
import React, { useState, FormEvent } from 'react';
import { Setup, Parameter } from '../../types';
import { PlusCircleIcon, TrashIcon } from '../common/Icons';

interface FormRowProps {
    children: React.ReactNode;
}
const FormRow: React.FC<FormRowProps> = ({ children }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">{children}</div>
);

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

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="space-y-4 pt-6 first:pt-0">
        <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
        </div>
        {children}
    </div>
);

interface SetupFormProps {
    initialData?: Setup | null;
    onSubmit: (data: Omit<Setup, 'id' | 'totalUploads' | 'lastUpload' | 'validUploads' | 'invalidUploads' | 'processingUploads' | 'totalSize'>) => void;
    onCancel: () => void;
}

const SetupForm: React.FC<SetupFormProps> = ({ initialData, onSubmit, onCancel }) => {
    const parameterInputClass = "mt-1 block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 text-sm text-gray-900 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:text-gray-100 dark:focus:border-primary-400";
    const [formData, setFormData] = useState({
        supersite: initialData?.supersite || '',
        sensorLabel: initialData?.sensorLabel || '',
        category: initialData?.category || 'Land-Atmosphere',
        contactPerson: initialData?.contactPerson || '',
        isActive: initialData?.isActive ?? true,
        coordinates: initialData?.coordinates || '',
        altitude: initialData?.altitude || '',
        crs: initialData?.crs || 'EPSG:3067',
        manufacturer: initialData?.manufacturer || '',
        model: initialData?.model || '',
        format: initialData?.format || 'CSV (UTF-8)',
        resolution: initialData?.resolution || '',
        timezone: initialData?.timezone || 'Europe/Helsinki',
        parameters: (initialData?.parameters && initialData.parameters.length > 0) ? initialData.parameters : [{ name: '', unit: '', min: null, max: null, description: '' }],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleParameterChange = (index: number, field: keyof Parameter, value: string | number | null) => {
        const newParameters = [...formData.parameters];
        (newParameters[index] as any)[field] = value;
        setFormData(prev => ({ ...prev, parameters: newParameters }));
    };

    const addParameter = () => {
        setFormData(prev => ({
            ...prev,
            parameters: [...prev.parameters, { name: '', unit: '', min: null, max: null, description: '' }]
        }));
    };

    const removeParameter = (index: number) => {
        const newParameters = formData.parameters.filter((_, i) => i !== index);
        setFormData(prev => ({ ...prev, parameters: newParameters }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Remove parameters that don't have a name
        const finalParameters = formData.parameters.filter(p => p.name.trim() !== '');
        onSubmit({ ...formData, parameters: finalParameters });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 text-gray-900 dark:text-gray-100">
             <FormSection title="Core Information">
                <FormRow>
                    <FormField label="Supersite" id="supersite" helpText="e.g., Oulanka, Pallas">
                        <input type="text" name="supersite" id="supersite" value={formData.supersite} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Sensor Label" id="sensorLabel" helpText="A unique, descriptive name for this sensor setup.">
                         <input type="text" name="sensorLabel" id="sensorLabel" value={formData.sensorLabel} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Category" id="category">
                        <select name="category" id="category" value={formData.category} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                            <option>Land-Atmosphere</option>
                            <option>Surface water</option>
                            <option>Cryosphere</option>
                        </select>
                    </FormField>
                    <FormField label="Contact Person Email" id="contactPerson" helpText="The primary contact for this setup.">
                         <input type="email" name="contactPerson" id="contactPerson" value={formData.contactPerson} onChange={handleChange} required className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                </FormRow>
                <div className="pt-2">
                    <div className="flex items-center">
                        <input type="checkbox" name="isActive" id="isActive" checked={formData.isActive} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                        <label htmlFor="isActive" className="ml-2 block text-sm font-medium text-gray-700 dark:text-gray-200">Setup is Active</label>
                    </div>
                     <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Inactive setups cannot receive new data uploads.</p>
                </div>
            </FormSection>

            <FormSection title="Location & Technical Details">
                <FormRow>
                     <FormField label="Coordinates" id="coordinates">
                        <input type="text" name="coordinates" id="coordinates" value={formData.coordinates} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Altitude" id="altitude">
                        <input type="text" name="altitude" id="altitude" value={formData.altitude} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Manufacturer" id="manufacturer">
                         <input type="text" name="manufacturer" id="manufacturer" value={formData.manufacturer} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Sensor Model" id="model">
                         <input type="text" name="model" id="model" value={formData.model} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Data Format" id="format">
                         <input type="text" name="format" id="format" value={formData.format} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                    <FormField label="Time Resolution" id="resolution" helpText="e.g., 5-minute intervals, hourly, daily">
                         <input type="text" name="resolution" id="resolution" value={formData.resolution} onChange={handleChange} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400" />
                    </FormField>
                </FormRow>
            </FormSection>

            <FormSection title="Data Parameters">
                <div className="space-y-4">
                    {formData.parameters.map((param, index) => (
                        <div key={index} className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 relative">
                            <button type="button" onClick={() => removeParameter(index)} className="absolute -top-2 -right-2 bg-red-100 text-danger rounded-full p-0.5 hover:bg-red-200">
                                <TrashIcon className="h-4 w-4" />
                            </button>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="text-xs font-medium text-gray-700 dark:text-gray-200">Name</label>
                                    <input type="text" placeholder="e.g., temperature" value={param.name} onChange={(e) => handleParameterChange(index, 'name', e.target.value)} className={parameterInputClass} />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-700 dark:text-gray-200">Unit</label>
                                    <input type="text" placeholder="e.g., degC" value={param.unit} onChange={(e) => handleParameterChange(index, 'unit', e.target.value)} className={parameterInputClass} />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-700 dark:text-gray-200">Description</label>
                                    <input type="text" placeholder="e.g., Air temperature" value={param.description} onChange={(e) => handleParameterChange(index, 'description', e.target.value)} className={parameterInputClass} />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-700 dark:text-gray-200">Min Value</label>
                                    <input type="number" placeholder="Optional" value={param.min ?? ''} onChange={(e) => handleParameterChange(index, 'min', e.target.value === '' ? null : Number(e.target.value))} className={parameterInputClass} />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-gray-700 dark:text-gray-200">Max Value</label>
                                    <input type="number" placeholder="Optional" value={param.max ?? ''} onChange={(e) => handleParameterChange(index, 'max', e.target.value === '' ? null : Number(e.target.value))} className={parameterInputClass} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <button type="button" onClick={addParameter} className="mt-2 inline-flex items-center px-3 py-1.5 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-700">
                    <PlusCircleIcon className="h-5 w-5 mr-2" />
                    Add Parameter
                </button>
            </FormSection>
            
            <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={onCancel} className="bg-white dark:bg-gray-700 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-btn shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                    Cancel
                </button>
                <button type="submit" className="py-2 px-4 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                    {initialData ? 'Save Changes' : 'Create Setup'}
                </button>
            </div>
        </form>
    );
};

export default SetupForm;
