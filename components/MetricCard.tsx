
import React from 'react';
import { Metric, IconName } from '../types';
import { ArrowUpIcon, ArrowDownIcon, DollarSignIcon, CpuIcon, MemoryStickIcon, ServerIcon } from '../constants';

const iconMap: Record<IconName, React.ReactNode> = {
    'DollarSignIcon': <DollarSignIcon />,
    'CpuIcon': <CpuIcon />,
    'MemoryStickIcon': <MemoryStickIcon />,
    'ServerIcon': <ServerIcon />,
};

const MetricCard: React.FC<Metric> = ({ title, value, change, changeType, icon }) => {
    const isIncrease = changeType === 'increase';
    const changeColor = isIncrease ? 'text-red-500' : 'text-green-500';

    return (
        <div className="bg-gray-800 border border-gray-700/50 p-5 rounded-xl shadow-lg transition-transform hover:scale-105 duration-300">
            <div className="flex items-center justify-between">
                <div className="text-gray-400">{title}</div>
                <div className="text-blue-400">{iconMap[icon]}</div>
            </div>
            <div className="mt-2">
                <p className="text-3xl font-bold text-white">{value}</p>
                <div className="flex items-center text-sm mt-1">
                    <span className={`flex items-center ${changeColor}`}>
                        {isIncrease ? <ArrowUpIcon className="w-4 h-4" /> : <ArrowDownIcon className="w-4 h-4" />}
                        {change}
                    </span>
                    <span className="text-gray-500 ml-2">from last month</span>
                </div>
            </div>
        </div>
    );
};

export default MetricCard;