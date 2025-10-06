import React from 'react';
import { Notification } from '../types';
import { InfoIcon, AlertTriangleIcon, AlertOctagonIcon } from '../constants';
import { useData } from '../context/DataContext';

const notificationIcons = {
    info: <InfoIcon className="text-blue-400" />,
    warning: <AlertTriangleIcon className="text-yellow-400" />,
    critical: <AlertOctagonIcon className="text-red-500" />,
};

const NotificationItem: React.FC<{ notification: Notification }> = ({ notification }) => {
    const { dismissNotification } = useData();
    const { id, type, message, timestamp } = notification;
    
    const typeClasses = {
        info: 'border-blue-500/50',
        warning: 'border-yellow-500/50',
        critical: 'border-red-500/50',
    };

    return (
        <div className={`flex items-start p-3 border-l-4 ${typeClasses[type]} bg-gray-800/50 group`}>
            <div className="w-6 h-6 mr-3 shrink-0 mt-1">{notificationIcons[type]}</div>
            <div className="flex-grow">
                <p className="text-sm text-gray-200">{message}</p>
                <p className="text-xs text-gray-500 mt-1">{timestamp}</p>
            </div>
             <button
                onClick={() => dismissNotification(id)}
                className="ml-2 p-1 text-gray-500 hover:text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Dismiss notification"
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
    );
};

const NotificationPanel: React.FC<{ notifications: Notification[] }> = ({ notifications }) => {
    return (
        <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg">
            <h3 className="text-lg font-semibold text-white p-4 border-b border-gray-700/50">Alerts & Recommendations</h3>
            <div className="space-y-2 p-2 max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                    notifications.map(n => (
                        <NotificationItem key={n.id} notification={n} />
                    ))
                ) : (
                    <div className="text-center py-8 text-sm text-gray-500">
                        No new alerts.
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotificationPanel;