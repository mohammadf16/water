
import React from 'react';
import { UploadStatus } from '../../types';
import { CheckCircleIcon, XCircleIcon, ClockIcon } from './Icons';

interface StatusBadgeProps {
  status: UploadStatus;
}

const statusConfig = {
  Valid: {
    icon: <CheckCircleIcon className="h-4 w-4" />,
    color: 'text-green-700 bg-green-100 dark:text-green-300 dark:bg-green-800/50',
    label: 'Valid',
  },
  Invalid: {
    icon: <XCircleIcon className="h-4 w-4" />,
    color: 'text-red-700 bg-red-100 dark:text-red-300 dark:bg-red-800/50',
    label: 'Invalid',
  },
  Processing: {
    icon: <ClockIcon className="h-4 w-4" />,
    color: 'text-yellow-700 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-800/50',
    label: 'Processing',
  },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { icon, color, label } = statusConfig[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium ${color}`}>
      {icon}
      {label}
    </span>
  );
};

export default StatusBadge;
