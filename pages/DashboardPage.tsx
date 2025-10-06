import React from 'react';
import MetricCard from '../components/MetricCard';
import ChartCard from '../components/ChartCard';
import NotificationPanel from '../components/NotificationPanel';
import ChatAssistant from '../components/ChatAssistant';
import { useData } from '../context/DataContext';

const DashboardPage: React.FC = () => {
    const { metrics, usageData, costData, notifications } = useData();
    return (
        <div className="space-y-6 animate-fade-in">
            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map(metric => (
                    <MetricCard key={metric.title} {...metric} />
                ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                    <ChartCard title="Resource Usage Trend (Last 7 Days)" data={usageData} type="line" />
                    <ChartCard title="Cost Breakdown by Provider" data={costData} type="bar" />
                </div>
                <div className="xl:col-span-1 space-y-6">
                    <NotificationPanel notifications={notifications} />
                    <ChatAssistant />
                </div>
            </div>
        </div>
    );
};

// Simple fade-in animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes fade-in {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
        animation: fade-in 0.5s ease-out forwards;
    }
`;
document.head.appendChild(style);


export default DashboardPage;