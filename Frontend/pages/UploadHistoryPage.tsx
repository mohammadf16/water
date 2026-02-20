
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Setup, UploadStatus } from '../types';
import StatusBadge from '../components/common/StatusBadge';
import { TrashIcon, FileIcon } from '../components/common/Icons';
import { useNotification } from '../contexts/NotificationContext';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const ITEMS_PER_PAGE = 10;

const UploadHistoryPage: React.FC = () => {
    const { user } = useAuth();
    const { getUploadsForUser, getSetupsForUser, deleteUpload } = useData();
    const uploads = useMemo(() => (user ? getUploadsForUser(user.email) : []), [user, getUploadsForUser]);
    const setups = useMemo(() => (user ? getSetupsForUser(user.email) : []), [user, getSetupsForUser]);
    const [filterSetup, setFilterSetup] = useState('All');
    const [filterStatus, setFilterStatus] = useState<UploadStatus | 'All'>('All');
    const [filterDateRange, setFilterDateRange] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const navigate = useNavigate();
    const { showConfirmation, addToast } = useNotification();

    const filteredUploads = useMemo(() => {
        return uploads
            .filter(u => filterSetup === 'All' || u.setupId === parseInt(filterSetup))
            .filter(u => filterStatus === 'All' || u.status === filterStatus)
            .filter(u => {
                if (filterDateRange === 'all') return true;
                const uploadDate = new Date(u.date);
                const today = new Date();
                const daysAgo = parseInt(filterDateRange);
                const filterDate = new Date();
                filterDate.setDate(today.getDate() - daysAgo);
                return uploadDate >= filterDate;
            });
    }, [uploads, filterSetup, filterStatus, filterDateRange]);
    
    const totalPages = Math.ceil(filteredUploads.length / ITEMS_PER_PAGE);
    const paginatedUploads = filteredUploads.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleDelete = (id: number) => {
        showConfirmation({
            title: 'Delete Upload Record',
            message: 'Are you sure you want to delete this upload record? This action cannot be undone.',
            onConfirm: () => {
                deleteUpload(id);
                addToast('Upload record deleted', 'success');
            },
        });
    };

    const UploadCard: React.FC<{ upload: Upload }> = ({ upload }) => (
        <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-4 space-y-3 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-bold truncate">{upload.filename}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{upload.setupName}</p>
                </div>
                <StatusBadge status={upload.status} />
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between items-end">
                <div>
                    <p><strong>Date:</strong> {upload.date}</p>
                    <p><strong>Size:</strong> {upload.size}</p>
                    <p><strong>Rows:</strong> {upload.totalRows}</p>
                </div>
                <div className="flex items-center space-x-4">
                    <button onClick={() => navigate(`/upload-details/${upload.id}`)} className="text-primary hover:text-primary-700 font-medium">View</button>
                    <button onClick={() => handleDelete(upload.id)} className="text-danger hover:text-red-700"><TrashIcon className="h-5 w-5"/></button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h1 className="text-h1">My Upload History</h1>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-soft grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-200 dark:border-gray-700">
                <div>
                    <label htmlFor="setup-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Setup</label>
                    <select id="setup-filter" value={filterSetup} onChange={e => setFilterSetup(e.target.value)} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                        <option value="All">All Setups</option>
                        {setups.map(s => <option key={s.id} value={s.id}>{s.supersite} - {s.sensorLabel}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                    <select id="status-filter" value={filterStatus} onChange={e => setFilterStatus(e.target.value as UploadStatus | 'All')} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                        <option value="All">All</option>
                        <option value="Valid">Valid</option>
                        <option value="Invalid">Invalid</option>
                        <option value="Processing">Processing</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="date-range-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Date Range</label>
                    <select id="date-range-filter" value={filterDateRange} onChange={e => setFilterDateRange(e.target.value)} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                        <option value="all">All Time</option>
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                        <option value="90">Last 90 days</option>
                    </select>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto hidden md:block">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Setup</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Filename</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Size</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Rows</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {paginatedUploads.map(upload => (
                                <tr key={upload.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{upload.setupName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.filename}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                        <div>{upload.date.split(' ')[0]}</div>
                                        <div>{upload.date.split(' ')[1]}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={upload.status} /></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.size}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                        <div>{upload.totalRows}</div>
                                        {upload.errorsCount > 0 && <div className="text-xs text-danger">{upload.errorsCount} errs</div>}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                        <button onClick={() => navigate(`/upload-details/${upload.id}`)} className="text-primary hover:text-primary-700">[View]</button>
                                        <button onClick={() => handleDelete(upload.id)} className="text-danger hover:text-red-700">[Del]</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 <div className="md:hidden p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                    {paginatedUploads.map(upload => <UploadCard key={upload.id} upload={upload} />)}
                </div>
                 {paginatedUploads.length === 0 ? (
                    <div className="p-4">
                        <EmptyState 
                          icon={<FileIcon className="h-8 w-8 text-gray-400" />}
                          title="No Uploads Found"
                          message="No uploads match the current filter criteria. Try adjusting your filters."
                        />
                    </div>
                ) : (
                    <div className="p-4 bg-white dark:bg-gray-800">
                      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                    </div>
                 )}
            </div>
        </div>
    );
};

export default UploadHistoryPage;
