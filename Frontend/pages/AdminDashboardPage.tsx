
import React from 'react';
import { Link } from 'react-router-dom';
import { Upload } from '../types';
import StatusBadge from '../components/common/StatusBadge';
import { DocumentChartBarIcon, UserGroupIcon, UploadIcon } from '../components/common/Icons';
import AdminNav from '../components/admin/AdminNav';
import { useData } from '../contexts/DataContext';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
  <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 flex items-center space-x-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
    <div className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/50 dark:to-primary-900/80 p-4 rounded-full">
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
);

const AdminDashboardPage: React.FC = () => {
    const { setups, uploads, users } = useData();
    const totalSetups = setups.length;
    const totalUsers = users.length;
    const totalUploads = uploads.length;
    const recentUploads: Upload[] = [...uploads].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

    return (
        <div className="space-y-8">
            <AdminNav />
            <div>
                <h1 className="text-h1 text-gray-900 dark:text-white">Admin Dashboard</h1>
                <p className="mt-1 text-gray-500 dark:text-gray-400">System-wide overview and statistics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Setups" value={totalSetups} icon={<DocumentChartBarIcon className="h-8 w-8 text-primary dark:text-primary-300"/>} />
                <StatCard title="Total Users" value={totalUsers} icon={<UserGroupIcon className="h-8 w-8 text-primary dark:text-primary-300"/>} />
                <StatCard title="Total Uploads" value={totalUploads} icon={<UploadIcon className="h-8 w-8 text-primary dark:text-primary-300"/>} />
            </div>

            <div>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-h2 text-gray-900 dark:text-white">Recent System-Wide Activity</h2>
                </div>
                 <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft overflow-x-auto border border-gray-200 dark:border-gray-700">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Setup</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">File</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                            </tr>
                        </thead>
                         <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {recentUploads.map(upload => (
                                <tr key={upload.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{upload.setupName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.filename}</td>
                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.uploadedBy}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={upload.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>
        </div>
    );
};

export default AdminDashboardPage;
