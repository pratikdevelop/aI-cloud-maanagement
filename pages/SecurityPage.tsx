import React from 'react';
import { ShieldIcon } from '../constants';
import { useData } from '../context/DataContext';
import { SecurityEvent } from '../types';

const SecurityEventItem: React.FC<{ event: SecurityEvent }> = ({ event }) => {
    const severityClasses = {
        Low: 'border-blue-500/50 text-blue-400',
        Medium: 'border-yellow-500/50 text-yellow-400',
        High: 'border-orange-500/50 text-orange-400',
        Critical: 'border-red-500/50 text-red-500',
    };
    return (
        <div className={`p-4 bg-gray-800/50 border-l-4 ${severityClasses[event.severity]} flex justify-between items-start`}>
            <div>
                <p className={`font-semibold ${severityClasses[event.severity]}`}>{event.severity} Severity Event</p>
                <p className="text-sm text-gray-300 mt-1">{event.description}</p>
            </div>
            <p className="text-xs text-gray-500 shrink-0 ml-4">{event.timestamp}</p>
        </div>
    );
};

const SecurityPage: React.FC = () => {
    const { securityEvents, complianceStatuses } = useData();

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-2xl font-semibold text-white mb-4">Security Center</h2>
                <p className="text-gray-400">Monitor threats, manage compliance, and respond to security events.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Security Score */}
                <div className="lg:col-span-1 bg-gray-800 border border-gray-700/50 rounded-xl p-6 flex flex-col items-center justify-center text-center">
                    <h3 className="text-lg font-semibold text-white mb-4">Overall Security Score</h3>
                    <div className="relative w-32 h-32">
                        <svg className="w-full h-full" viewBox="0 0 36 36">
                            <path className="text-gray-700" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            <path className="text-green-500" strokeWidth="3" strokeDasharray="92, 100" strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-bold text-white">A</div>
                    </div>
                    <p className="mt-4 text-green-400 font-semibold">Excellent (92%)</p>
                    <p className="text-sm text-gray-500 mt-1">Last scan: 3 hours ago</p>
                </div>
                
                {/* Compliance Status */}
                <div className="lg:col-span-2 bg-gray-800 border border-gray-700/50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">Compliance Status</h3>
                    <div className="space-y-3">
                        {complianceStatuses.map(cs => (
                             <div key={cs.id} className="flex justify-between items-center bg-gray-900/50 p-3 rounded-lg">
                                <p className="font-medium text-gray-300">{cs.standard}</p>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                                    cs.status === 'Compliant' ? 'bg-green-500/10 text-green-400' :
                                    cs.status === 'In-Progress' ? 'bg-blue-500/10 text-blue-400' :
                                    'bg-red-500/10 text-red-400'
                                }`}>
                                    {cs.status}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Security Events */}
             <div>
                 <h3 className="text-lg font-semibold text-white mb-4">Recent Security Events</h3>
                 <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg p-2 space-y-2">
                    {securityEvents.map(event => (
                        <SecurityEventItem key={event.id} event={event} />
                    ))}
                 </div>
             </div>
        </div>
    );
};

export default SecurityPage;