
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Setup, Upload } from '../types';
import Spinner from '../components/common/Spinner';
import StatusBadge from '../components/common/StatusBadge';
import EmptyState from '../components/common/EmptyState';
import { UploadIcon, DocumentChartBarIcon } from '../components/common/Icons';
import { useData } from '../contexts/DataContext';

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 text-center border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
  </div>
);

const SetupCard: React.FC<{ setup: Setup }> = ({ setup }) => {
    const navigate = useNavigate();
    return (
        <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700">
            <div>
                <div className="flex justify-between items-start">
                    <h3 className="text-h3 text-gray-900 dark:text-white">📍 {setup.supersite}</h3>
                    <span className="text-xs font-medium bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300 px-2 py-1 rounded-badge">{setup.category}</span>
                </div>
                <p className="font-semibold mt-1">{setup.sensorLabel}</p>

                <div className="mt-4 text-sm text-gray-600 dark:text-gray-300 space-y-1">
                    <p>Parameters: {setup.parameters.map(p => `${p.name} (${p.unit})`).join(', ')}</p>
                    <p>Format: {setup.format} | Resolution: {setup.resolution}</p>
                </div>
                 <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-3 flex text-sm text-gray-500 dark:text-gray-400 justify-between">
                    <span>📊 {setup.totalUploads} uploads</span>
                    {setup.lastUpload && <span>📅 Last: {new Date(setup.lastUpload).toLocaleDateString('en-US', { month: 'short', day: 'numeric'})}</span>}
                </div>
            </div>
            <div className="mt-6 flex space-x-3">
                <button onClick={() => navigate(`/upload/${setup.id}`)} className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-btn shadow-sm text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">
                    📤 Upload Data
                </button>
                <button onClick={() => navigate(`/setup/${setup.id}`)} className="flex-1 inline-flex justify-center items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                    ℹ️ View Details
                </button>
            </div>
        </div>
    );
};


const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { getSetupsForUser, getUploadsForUser } = useData();
  const [loading, setLoading] = useState(true);
  const [mySetups, setMySetups] = useState<Setup[]>([]);
  const [recentUploads, setRecentUploads] = useState<Upload[]>([]);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const setups = getSetupsForUser(user.email);
    const uploads = getUploadsForUser(user.email).slice(0, 5);
    setMySetups(setups);
    setRecentUploads(uploads);
    setLoading(false);
  }, [user, getSetupsForUser, getUploadsForUser]);
  
  if (loading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }
  
  const thisMonthUploads = recentUploads.filter(u => {
    const uploadDate = new Date(u.date.replace(',', ''));
    const today = new Date();
    return uploadDate.getMonth() === today.getMonth() && uploadDate.getFullYear() === today.getFullYear();
  }).length;

  const lastUploadDate = mySetups.length > 0 && mySetups[0].lastUpload ? new Date(mySetups[0].lastUpload).toLocaleDateString('en-US', { month: 'short', day: 'numeric'}) : 'N/A';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-h1 text-gray-900 dark:text-white">Welcome back, {user?.name.split(' ')[0]}! 👋</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="My Setups" value={mySetups.length} />
        <StatCard title="This Month" value={`${thisMonthUploads} files`} />
        <StatCard title="Last Upload" value={lastUploadDate} />
      </div>

      <div>
        <h2 className="text-h2 text-gray-900 dark:text-white mb-4">My Data Setups</h2>
        
        {mySetups.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {mySetups.map(setup => <SetupCard key={setup.id} setup={setup} />)}
          </div>
        ) : (
          <EmptyState
            icon={<DocumentChartBarIcon className="h-8 w-8 text-gray-400" />}
            title="No Data Setups Found"
            message="You are not currently assigned to any data setups. Please contact an administrator if you believe this is an error."
          />
        )}
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-h2 text-gray-900 dark:text-white">Recent Activity</h2>
          {recentUploads.length > 0 && <Link to="/history" className="text-sm font-medium text-primary hover:underline">View All History</Link>}
        </div>
        {recentUploads.length > 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft overflow-x-auto border border-gray-200 dark:border-gray-700">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700/50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Setup</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">File</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {recentUploads.map(upload => (
                    <tr key={upload.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{upload.setupName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{upload.filename}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{new Date(upload.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm"><StatusBadge status={upload.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
        ) : (
             <EmptyState
                icon={<UploadIcon className="h-8 w-8 text-gray-400" />}
                title="No Recent Activity"
                message="Your recent uploads will be displayed here."
             />
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
