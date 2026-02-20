
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Upload } from '../types';
import Spinner from '../components/common/Spinner';
import StatusBadge from '../components/common/StatusBadge';
import { ArrowLeftIcon, CheckCircleIcon, XCircleIcon, ExclamationTriangleIcon, TrashIcon, UploadIcon } from '../components/common/Icons';
import { useNotification } from '../contexts/NotificationContext';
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

const Timeline: React.FC<{ timeline: { step: string; timestamp: string; completed: boolean }[] }> = ({ timeline }) => (
    <ol className="relative border-l border-gray-200 dark:border-gray-700 ml-4">
        {timeline.map((item, index) => (
            <li key={index} className="mb-6 ml-6">
                <span className={`absolute flex items-center justify-center w-6 h-6 rounded-full -left-3 ring-8 ring-white dark:ring-gray-900 ${item.completed ? 'bg-primary-200 dark:bg-primary-900' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    {item.completed ? <CheckCircleIcon className="w-3 h-3 text-primary" /> : <div className="w-3 h-3 bg-gray-400 rounded-full"></div>}
                </span>
                <h3 className="flex items-center mb-1 text-md font-semibold text-gray-900 dark:text-white">{item.step}</h3>
                {item.completed && <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">{item.timestamp}</time>}
            </li>
        ))}
    </ol>
);

const IssuesTable: React.FC<{ title: string; issues: { row: number; column: string; value: string; expected: string; message: string }[]; type: 'error' | 'warning' }> = ({ title, issues, type }) => (
    <div>
        <h3 className={`text-h3 mb-4 flex items-center ${type === 'error' ? 'text-danger' : 'text-yellow-600'}`}>
            {type === 'error' ? <XCircleIcon className="h-5 w-5 mr-2" /> : <ExclamationTriangleIcon className="h-5 w-5 mr-2" />}
            {title} ({issues.length}):
        </h3>
        <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-card shadow-soft border border-gray-200 dark:border-gray-700">
            <table className="min-w-full text-sm">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                    <tr>
                        <th className="px-4 py-2 text-left font-medium">Row</th>
                        <th className="px-4 py-2 text-left font-medium">Column</th>
                        <th className="px-4 py-2 text-left font-medium">Value</th>
                        <th className="px-4 py-2 text-left font-medium">Expected</th>
                        <th className="px-4 py-2 text-left font-medium">Message</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {issues.map((issue, i) => (
                        <tr key={i}>
                            <td className="px-4 py-2">{issue.row}</td>
                            <td className="px-4 py-2 font-mono text-xs">{issue.column}</td>
                            <td className="px-4 py-2 font-mono text-xs text-danger dark:text-red-400">"{issue.value}"</td>
                            <td className="px-4 py-2 font-mono text-xs">"{issue.expected}"</td>
                            <td className="px-4 py-2">{issue.message}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);


const UploadDetailsPage: React.FC = () => {
    const { uploadId } = useParams<{ uploadId: string }>();
    const navigate = useNavigate();
    const { getUploadById, deleteUpload } = useData();
    const [upload, setUpload] = useState<Upload | null>(null);
    const [loading, setLoading] = useState(true);
    const { showConfirmation, addToast } = useNotification();

    useEffect(() => {
        const foundUpload = getUploadById(parseInt(uploadId || '', 10));
        setUpload(foundUpload || null);
        setLoading(false);
    }, [uploadId, getUploadById]);

    const handleDelete = () => {
        if (!upload) return;
        showConfirmation({
            title: 'Delete Upload',
            message: `Are you sure you want to delete the record for "${upload.filename}"? This action cannot be undone.`,
            onConfirm: () => {
                deleteUpload(upload.id);
                addToast('Upload record deleted', 'success');
                navigate('/history');
            }
        });
    };

    if (loading) return <div className="flex justify-center items-center h-64"><Spinner /></div>;
    if (!upload) return <div className="text-center text-red-500">Upload not found.</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-h1 truncate">Upload Details</h1>
                 <button onClick={() => navigate('/history')} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white">
                    [Close]
                </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <InfoCard title="Upload Information">
                        <InfoRow label="File" value={upload.filename} />
                        <InfoRow label="Setup" value={<Link to={`/setup/${upload.setupId}`} className="font-medium text-primary hover:underline">{upload.setupName}</Link>} />
                        <InfoRow label="Uploaded" value={upload.timeline[0]?.timestamp || upload.date} />
                        <InfoRow label="Size" value={upload.size} />
                        <InfoRow label="Uploaded by" value={upload.uploadedBy} />
                    </InfoCard>
                    <InfoCard title="Processing Timeline">
                        {upload.timeline.length > 0 ? (
                            <Timeline timeline={upload.timeline} />
                        ) : <p className="text-sm text-gray-500">Timeline data not available.</p>}
                    </InfoCard>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <InfoCard title="Validation Results">
                         <InfoRow label="Status" value={<StatusBadge status={upload.status} />} />
                         <InfoRow label="Total Rows" value={upload.totalRows} />
                         <InfoRow label="Valid Rows" value={upload.validRows} />
                         <InfoRow label="Invalid Rows" value={upload.invalidRows} />
                    </InfoCard>

                    {upload.warnings.length > 0 && <IssuesTable title="Warnings" issues={upload.warnings} type="warning" />}
                    {upload.errors.length > 0 && <IssuesTable title="Errors" issues={upload.errors} type="error" />}

                    {upload.errors.length === 0 && upload.warnings.length === 0 && (
                        <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 text-center border border-gray-200 dark:border-gray-700">
                            <CheckCircleIcon className="h-12 w-12 text-success mx-auto" />
                            <p className="mt-2 font-medium">No errors or warnings found.</p>
                        </div>
                     )}
                     
                     <div className="flex items-center space-x-4">
                        {upload.status === 'Invalid' && (
                            <button onClick={() => navigate(`/upload/${upload.setupId}`)} className="inline-flex items-center px-4 py-2 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-700">
                                Re-upload Corrected File
                            </button>
                        )}
                        <button onClick={handleDelete} className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-btn shadow-sm text-sm font-medium text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                           Delete Upload
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UploadDetailsPage;
