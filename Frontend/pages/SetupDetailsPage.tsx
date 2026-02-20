
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Setup, Parameter } from '../types';
import Spinner from '../components/common/Spinner';
import { ArrowLeftIcon, UploadIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '../components/common/Icons';
import { useData } from '../contexts/DataContext';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-h3 text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2 mb-4">{title}</h3>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
            {children}
        </div>
    </div>
);

const InfoRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-1 py-1">
        <dt className="font-medium text-gray-500 dark:text-gray-400">{label}</dt>
        <dd className="md:col-span-2">{value}</dd>
    </div>
);

const ParametersTable: React.FC<{parameters: Parameter[]}> = ({parameters}) => (
    <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Parameter</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Unit</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Min</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Max</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Desc</th>
                </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {parameters.map(p => (
                    <tr key={p.name}>
                        <td className="px-4 py-2 whitespace-nowrap font-mono text-xs">{p.name}</td>
                        <td className="px-4 py-2 whitespace-nowrap">{p.unit}</td>
                        <td className="px-4 py-2 whitespace-nowrap">{p.min ?? 'N/A'}</td>
                        <td className="px-4 py-2 whitespace-nowrap">{p.max ?? 'N/A'}</td>
                        <td className="px-4 py-2">{p.description}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

const SetupDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { getSetupById } = useData();
    const [setup, setSetup] = useState<Setup | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const foundSetup = getSetupById(parseInt(id || '', 10));
        setSetup(foundSetup || null);
        setLoading(false);
    }, [id, getSetupById]);

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    if (!setup) return <div className="text-center text-red-500">Setup not found.</div>;
    
    const csvExample = `timestamp,${setup.parameters.map(p => p.name).join(',')}\n2026-02-10 00:00:00,8.5,65.2\n2026-02-10 00:05:00,8.3,66.1`;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <Link to="/dashboard" className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary">
                    <ArrowLeftIcon className="h-4 w-4 mr-2" />
                    Back to Dashboard
                </Link>
                <button onClick={() => navigate(`/upload/${setup.id}`)} className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                    <UploadIcon className="h-5 w-5 mr-2" />
                    Upload Data
                </button>
            </div>

            <div>
                <h1 className="text-h1 text-gray-900 dark:text-white">📍 {setup.supersite} Supersite - {setup.sensorLabel}</h1>
                <span className={`mt-2 inline-flex items-center rounded-badge px-2.5 py-0.5 text-xs font-medium ${setup.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300'}`}>
                    {setup.isActive ? 'Active' : 'Inactive'}
                </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <InfoCard title="Location Information">
                        <InfoRow label="Supersite" value={setup.supersite} />
                        <InfoRow label="Coordinates" value={setup.coordinates} />
                        <InfoRow label="Altitude" value={setup.altitude} />
                        <InfoRow label="CRS" value={setup.crs} />
                    </InfoCard>
                    <InfoCard title="Sensor Information">
                        <InfoRow label="Label" value={setup.sensorLabel} />
                        <InfoRow label="Manufacturer" value={setup.manufacturer} />
                        <InfoRow label="Model" value={setup.model} />
                        <InfoRow label="Category" value={setup.category} />
                    </InfoCard>
                </div>
                <div className="space-y-6">
                    <InfoCard title="Parameters Measured">
                       <ParametersTable parameters={setup.parameters} />
                    </InfoCard>
                    <InfoCard title="Upload Requirements">
                        <InfoRow label="Format" value={`${setup.format} encoding`} />
                        <InfoRow label="Resolution" value={setup.resolution} />
                        <InfoRow label="Timezone" value={setup.timezone} />
                        <div className="pt-4">
                           <p className="font-medium text-gray-500 dark:text-gray-400 mb-2">Expected CSV structure:</p>
                            <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-lg text-xs text-gray-800 dark:text-gray-200 font-mono">
                                {csvExample}
                            </pre>
                        </div>
                    </InfoCard>
                </div>
            </div>
            
            <InfoCard title="Statistics">
                <InfoRow label="Total Uploads" value={String(setup.totalUploads)} />
                <InfoRow label="Total Size" value={setup.totalSize} />
                <InfoRow label="Last Upload" value={setup.lastUpload || 'N/A'} />
                <InfoRow label="Status" value={
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-xs">
                        <span>Valid: {setup.validUploads}</span>
                        <span>|</span>
                        <span>Invalid: {setup.invalidUploads}</span>
                        <span>|</span>
                        <span>Processing: {setup.processingUploads}</span>
                    </div>
                } />
            </InfoCard>
            
            <div className="flex items-center space-x-4">
                 <button onClick={() => navigate(`/upload/${setup.id}`)} className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                    📤 Upload Data
                </button>
                 <button onClick={() => navigate(`/history`)} className="inline-flex justify-center items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    📊 View Upload History
                </button>
            </div>
        </div>
    );
};

export default SetupDetailsPage;
