
import React from 'react';
import { NavLink } from 'react-router-dom';

const adminNavLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', end: true },
    { name: 'Data Setups', path: '/admin/setups', end: false },
    { name: 'Template Import', path: '/admin/import', end: false },
    { name: 'User Management', path: '/admin/users', end: false },
];

const AdminNav: React.FC = () => {
    return (
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
            <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                {adminNavLinks.map((link) => (
                    <NavLink
                        key={link.name}
                        to={link.path}
                        end={link.end}
                        className={({ isActive }) =>
                            `admin-nav-link relative whitespace-nowrap py-3 px-1 font-medium text-sm transition-colors ${
                                isActive
                                    ? 'text-primary dark:text-primary-400'
                                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                            }`
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default AdminNav;
