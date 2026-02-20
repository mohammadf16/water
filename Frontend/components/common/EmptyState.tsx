
import React from 'react';

interface EmptyStateProps {
    icon: React.ReactNode;
    title: string;
    message: string;
    children?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, message, children }) => (
    <div className="text-center py-12 px-6 bg-white dark:bg-gray-800 rounded-card shadow-soft border border-gray-200 dark:border-gray-700">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100 dark:bg-gray-700">
            {icon}
        </div>
        <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">{title}</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{message}</p>
        {children && <div className="mt-6">{children}</div>}
    </div>
);

export default EmptyState;
