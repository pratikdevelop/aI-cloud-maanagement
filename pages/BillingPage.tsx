import React from 'react';
import { useData } from '../context/DataContext';
import ChartCard from '../components/ChartCard';
import { CostDataPoint } from '../types';

const BillingPage: React.FC = () => {
    const { invoices } = useData();

    // Mock data for the current billing cycle chart
    const currentCycleCost: CostDataPoint[] = [
        { name: 'Week 1', cost: 850 },
        { name: 'Week 2', cost: 1500 },
        { name: 'Week 3', cost: 2300 },
        { name: 'Week 4 (Est.)', cost: 3100 },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-2xl font-semibold text-white mb-4">Billing & Cost Management</h2>
                <p className="text-gray-400">Manage your subscription, view invoices, and track your spending.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Current Plan */}
                <div className="lg:col-span-1 bg-gray-800 border border-gray-700/50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white">Current Plan</h3>
                    <p className="text-4xl font-bold text-blue-400 mt-4">Pro</p>
                    <p className="text-gray-400 mt-2">$99 per month</p>
                    <p className="text-sm text-gray-500 mt-4">Your plan renews on June 30, 2024.</p>
                    <button className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                        Manage Subscription
                    </button>
                </div>

                {/* Billing Cycle */}
                <div className="lg:col-span-2">
                    <ChartCard title="Current Billing Cycle Cost" data={currentCycleCost} type="bar" />
                </div>
            </div>

            {/* Invoice History */}
            <div>
                 <h3 className="text-lg font-semibold text-white mb-4">Invoice History</h3>
                 <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-700">
                            <thead className="bg-gray-800/50">
                                <tr>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-white sm:pl-6">Invoice ID</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Date</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Amount</th>
                                    <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">Status</th>
                                    <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6 text-right text-sm font-semibold text-white">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-700/50 bg-gray-800">
                                {invoices.map((invoice) => (
                                    <tr key={invoice.id}>
                                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-6">{invoice.id}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{new Date(invoice.date).toLocaleDateString()}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">${invoice.amount.toFixed(2)}</td>
                                        <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">
                                             <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                                 invoice.status === 'Paid' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                                             }`}>
                                                {invoice.status}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                            <a href="#" className="text-blue-400 hover:text-blue-300">Download</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BillingPage;