import React from 'react';
import { CostRecommendation } from '../types';
import { AwsIcon, AzureIcon, GcpIcon, ZapIcon } from '../constants';
import { useData } from '../context/DataContext';

interface CostOptimizationCardProps {
    recommendation: CostRecommendation;
}

const providerIcons: Record<CostRecommendation['provider'], React.ReactNode> = {
    AWS: <AwsIcon className="w-6 h-6" />,
    Azure: <AzureIcon className="w-6 h-6" />,
    GCP: <GcpIcon className="w-6 h-6" />,
};

const CostOptimizationCard: React.FC<CostOptimizationCardProps> = ({ recommendation }) => {
    const { dismissRecommendation } = useData();
    const { id, provider, resource, recommendation: recText, potentialSavings } = recommendation;

    return (
        <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg flex flex-col justify-between p-5 transition-transform hover:scale-105 duration-300">
            <div>
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                        {providerIcons[provider]}
                        <span className="font-semibold text-gray-300">{provider}</span>
                    </div>
                    <div className="flex items-center text-sm text-green-400 bg-green-500/10 px-2 py-1 rounded-full">
                        <ZapIcon className="w-4 h-4 mr-1"/>
                        <span>Savings</span>
                    </div>
                </div>

                <h4 className="font-bold text-lg text-white truncate" title={resource}>{resource}</h4>
                <p className="text-sm text-gray-400 mt-1">{recText}</p>
            </div>
            
            <div className="mt-6">
                <div className="text-center mb-4">
                    <p className="text-sm text-gray-400">Potential Monthly Savings</p>
                    <p className="text-3xl font-bold text-green-400">${potentialSavings.toFixed(2)}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button 
                        onClick={() => dismissRecommendation(id)}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                        Dismiss
                    </button>
                    <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                        Take Action
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CostOptimizationCard;