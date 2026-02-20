
import React, { useState } from 'react';
import { User } from '../types';
import { UserGroupIcon, TrashIcon } from '../components/common/Icons';
import { useNotification } from '../contexts/NotificationContext';
import Modal from '../components/common/Modal';
import UserForm from '../components/admin/UserForm';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import AdminNav from '../components/admin/AdminNav';
import { useData } from '../contexts/DataContext';

const ITEMS_PER_PAGE = 10;

const RoleBadge: React.FC<{ role: 'Admin' | 'Researcher' }> = ({ role }) => {
    const color = role === 'Admin' ? 'bg-primary-100 text-primary-800 dark:bg-primary-900/50 dark:text-primary-300' : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    return <span className={`px-2 py-1 text-xs font-medium rounded-badge ${color}`}>{role}</span>;
};

const StatusBadge: React.FC<{ status: 'Active' | 'Inactive' }> = ({ status }) => {
    const color = status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : 'bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    return <span className={`px-2 py-1 text-xs font-medium rounded-badge ${color}`}>{status}</span>;
};

const AdminUserManagementPage: React.FC = () => {
    const { users, createOrUpdateUser, deleteUser } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const { showConfirmation, addToast } = useNotification();
    
    const totalPages = Math.ceil(users.length / ITEMS_PER_PAGE);
    const paginatedUsers = users.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleOpenCreateModal = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = (user: User) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleDelete = (id: number) => {
        showConfirmation({
            title: 'Delete User',
            message: 'Are you sure you want to delete this user? This action cannot be undone.',
            onConfirm: () => {
                deleteUser(id);
                addToast('User deleted successfully', 'success');
            },
        });
    };
    
    const handleFormSubmit = (data: Omit<User, 'id' | 'status'> & { password?: string }) => {
        if (editingUser) {
            createOrUpdateUser(data, editingUser.id);
            addToast('User updated successfully', 'success');
        } else {
            createOrUpdateUser(data);
            addToast('User created successfully', 'success');
        }
        setIsModalOpen(false);
    };
    
    const UserCard: React.FC<{ user: User }> = ({ user }) => (
        <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft p-4 space-y-3 border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-start">
                <div>
                    <p className="font-bold">{user.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                </div>
                <RoleBadge role={user.role} />
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between items-end">
                <p>{user.organization}</p>
                <div className="flex items-center space-x-4">
                    <button onClick={() => handleOpenEditModal(user)} className="text-primary hover:text-primary-700 font-medium">Edit</button>
                    <button onClick={() => handleDelete(user.id)} className="text-danger hover:text-red-700"><TrashIcon className="h-5 w-5"/></button>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <AdminNav />
            <div className="md:flex md:items-center md:justify-between">
                <h1 className="text-h1">User Management</h1>
                <button 
                    onClick={handleOpenCreateModal}
                    className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform"
                >
                    Create New User
                </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-card shadow-soft overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="overflow-x-auto hidden md:block">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Org</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                            {paginatedUsers.map(user => (
                                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{user.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">{user.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{user.organization}</td>
                                    <td className="px-6 py-4 whitespace-nowrap"><RoleBadge role={user.role} /></td>
                                    <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={user.status} /></td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-4">
                                        <button onClick={() => handleOpenEditModal(user)} className="text-primary hover:text-primary-700">[Edit]</button>
                                        <button onClick={() => handleDelete(user.id)} className="text-danger hover:text-red-700">[Delete]</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="md:hidden p-4 space-y-4 bg-gray-50 dark:bg-gray-900/50">
                    {paginatedUsers.map(user => <UserCard key={user.id} user={user} />)}
                </div>
                 {paginatedUsers.length === 0 ? (
                    <div className="p-4 bg-white dark:bg-gray-800">
                        <EmptyState 
                          icon={<UserGroupIcon className="h-8 w-8 text-gray-400" />}
                          title="No Users Found"
                          message="There are no users in the system yet.">
                            <button 
                                onClick={handleOpenCreateModal}
                                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent rounded-btn shadow-sm text-sm font-medium text-white bg-gradient-to-r from-primary to-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all transform"
                            >
                                <UserGroupIcon className="h-5 w-5 mr-2" />
                                Add First User
                            </button>
                          </EmptyState>
                    </div>
                 ) : (
                    <div className="p-4 bg-white dark:bg-gray-800">
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
                    </div>
                 )}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingUser ? 'Edit User' : 'Create New User'}>
                <UserForm 
                    initialData={editingUser}
                    onSubmit={handleFormSubmit}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
};

export default AdminUserManagementPage;
