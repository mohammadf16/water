
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Setup, User } from '../types';
import { DocumentPlusIcon, TrashIcon, CheckCircleIcon, XCircleIcon, DocumentChartBarIcon } from '../components/common/Icons';
import { useNotification } from '../contexts/NotificationContext';
import Modal from '../components/common/Modal';
import SetupForm from '../components/admin/SetupForm';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import AdminNav from '../components/admin/AdminNav';
import { useData } from '../contexts/DataContext';

const ITEMS_PER_PAGE = 10;

const AdminSetupManagementPage: React.FC = () => {
    const navigate = useNavigate();
    const { setups, users, deleteSetup, createOrUpdateSetup } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    const [filterContact, setFilterContact] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSetup, setEditingSetup] = useState<Setup | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const { showConfirmation, addToast } = useNotification();

    const filteredSetups = useMemo(() => {
        return setups
            .filter(s => searchTerm === '' || s.supersite.toLowerCase().includes(searchTerm.toLowerCase()) || s.sensorLabel.toLowerCase().includes(searchTerm.toLowerCase()))
            .filter(s => filterContact === 'All' || s.contactPerson === filterContact)
            .filter(s => filterStatus === 'All' || (filterStatus === 'Active' ? s.isActive : !s.isActive));
    }, [setups, searchTerm, filterContact, filterStatus]);
    
    const totalPages = Math.ceil(filteredSetups.length / ITEMS_PER_PAGE);
    const paginatedSetups = filteredSetups.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleOpenCreateModal = () => {
        setEditingSetup(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (setup: Setup) => {
        setEditingSetup(setup);
        setIsModalOpen(true);
    };
    
    const handleDelete = (id: number) => {
      showConfirmation({
        title: 'Delete Setup',
        message: 'Are you sure you want to delete this setup? This will also remove associated upload history and cannot be undone.',
        onConfirm: () => {
            deleteSetup(id);
            addToast('Setup deleted successfully', 'success');
        },
      });
    };

    const handleFormSubmit = (data: Omit<Setup, 'id' | 'totalUploads' | 'lastUpload' | 'validUploads' | 'invalidUploads' | 'processingUploads' | 'totalSize'>) => {
        if (editingSetup) {
            createOrUpdateSetup(data, editingSetup.id);
            addToast('Setup updated successfully', 'success');
        } else {
            createOrUpdateSetup(data);
            addToast('Setup created successfully', 'success');
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <AdminNav />
            <div className="md:flex md:items-center md:justify-between">
                <h1 className="text-h1">Data Setup Management</h1>
                <div className="flex items-center space-x-2 mt-4 md:mt-0">
                    <button onClick={() => navigate('/admin/import')} className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-btn text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">Import Template</button>
                    <button onClick={handleOpenCreateModal} className="inline-flex items-center px-4 py-2 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform">Create New Setup</button>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-card shadow-soft grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-200 dark:border-gray-700">
                 <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400"
                />
                 <select value={filterContact} onChange={e => setFilterContact(e.target.value)} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                    <option value="All">All users</option>
                    {users.map(u => <option key={u.id} value={u.email}>{u.name}</option>)}
                </select>
                 <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="block w-full rounded-btn border-2 border-gray-200 bg-gray-50 py-2 px-3 focus:border-primary-400 focus:ring-2 focus:ring-primary/50 dark:bg-gray-700/50 dark:border-gray-600 dark:focus:border-primary-400">
                    <option value="All">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Supersite</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Sensor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Category</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Params</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Contact</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Upl</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {paginatedSetups.map(setup => (
                                <tr key={setup.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{setup.supersite}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{setup.sensorLabel}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{setup.category}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">{setup.parameters.length}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">{setup.contactPerson}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-center">{setup.totalUploads}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                                        <button onClick={() => handleOpenEditModal(setup)} className="text-primary hover:text-primary-700">[Edit]</button>
                                        <button onClick={() => navigate(`/setup/${setup.id}`)} className="text-primary hover:text-primary-700">[View]</button>
                                        <button onClick={() => handleDelete(setup.id)} className="text-danger hover:text-red-700">[Del]</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {paginatedSetups.length === 0 ? (
                    <div className="p-4 bg-white dark:bg-gray-800">
                        <EmptyState 
                          icon={<DocumentChartBarIcon className="h-8 w-8 text-gray-400" />}
                          title="No Setups Found"
                          message="No data setups match your search criteria."
                        />
                    </div>
                 ) : (
                    <div className="p-4 bg-white dark:bg-gray-800">
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                    </div>
                 )}
            </div>
            
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingSetup ? 'Edit Setup' : 'Create New Setup'}>
                <SetupForm
                    initialData={editingSetup}
                    onSubmit={handleFormSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

export default AdminSetupManagementPage;
