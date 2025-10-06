
import React from 'react';
import { CloudResource } from '../types';
import { AwsIcon, AzureIcon, GcpIcon } from '../constants';

interface ResourceListProps {
  resources: CloudResource[];
  onResourceSelect: (resource: CloudResource) => void;
}

const providerIcons: Record<CloudResource['provider'], React.ReactNode> = {
    AWS: <AwsIcon className="w-5 h-5" />,
    Azure: <AzureIcon className="w-5 h-5" />,
    GCP: <GcpIcon className="w-5 h-5" />,
};

const statusColors: Record<CloudResource['status'], string> = {
    running: 'bg-green-500/10 text-green-400',
    stopped: 'bg-yellow-500/10 text-yellow-400',
    terminated: 'bg-red-500/10 text-red-400',
    available: 'bg-blue-500/10 text-blue-400',
};

const ResourceList: React.FC<ResourceListProps> = ({ resources, onResourceSelect }) => {
    return (
        <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-gray-800/50">
                        <tr>
                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6">Name</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Provider</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Type</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Region</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Status</th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Monthly Cost</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50 bg-gray-800">
                        {resources.map((resource) => (
                            <tr
                                key={resource.id}
                                onClick={() => onResourceSelect(resource)}
                                className="hover:bg-gray-700/50 cursor-pointer transition-colors duration-200"
                            >
                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">{resource.name}</td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                    <div className="flex items-center gap-x-2">
                                        {providerIcons[resource.provider]}
                                        {resource.provider}
                                    </div>
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{resource.type}</td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{resource.region}</td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${statusColors[resource.status]}`}>
                                        {resource.status}
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">${resource.costPerMonth.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ResourceList;
