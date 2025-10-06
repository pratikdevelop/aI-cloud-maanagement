import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { AwsIcon, AzureIcon, GcpIcon } from '../constants';
import { User } from '../types';

type SettingsTab = 'profile' | 'integrations' | 'notifications';

const SettingsPage: React.FC = () => {
    const { user, updateUser } = useData();
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
    const [profile, setProfile] = useState<Partial<User>>({ name: '', email: '' });

    useEffect(() => {
        if (user) {
            setProfile({ name: user.name, email: user.email });
        }
    }, [user]);

    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({ ...prev, [id]: value }));
    };
    
    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        updateUser(profile);
        // Add a visual confirmation if desired, e.g., a toast notification
    };

    const TabButton: React.FC<{tabId: SettingsTab; children: React.ReactNode;}> = ({ tabId, children }) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`px-4 py-2 text-sm font-medium rounded-md ${
                activeTab === tabId
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:bg-gray-700 hover:text-white'
            }`}
        >
            {children}
        </button>
    );

    const ProfileSettings = () => (
        <form onSubmit={handleProfileSave}>
            <div className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold leading-6 text-white">Profile Information</h3>
                    <p className="mt-1 text-sm text-gray-400">Update your personal details and avatar.</p>
                </div>
                <div className="flex items-center space-x-4">
                    <img src={user?.avatarUrl} alt="User Avatar" className="w-20 h-20 rounded-full object-cover" />
                    <button type="button" className="bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium py-2 px-3 rounded-lg">Change Avatar</button>
                </div>
                <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                        <input type="text" id="name" value={profile.name || ''} onChange={handleProfileChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-blue-500" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                        <input type="email" id="email" value={profile.email || ''} onChange={handleProfileChange} className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-blue-500" />
                    </div>
                </div>
                <div className="pt-5 text-right">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg">Save Changes</button>
                </div>
            </div>
        </form>
    );
    
    const IntegrationsSettings = () => (
         <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold leading-6 text-white">Cloud Provider Integrations</h3>
                <p className="mt-1 text-sm text-gray-400">Manage your connected cloud accounts.</p>
            </div>
            <ul className="space-y-4">
                <li className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                        <AwsIcon className="w-8 h-8"/>
                        <span className="font-medium text-white">Amazon Web Services</span>
                    </div>
                    <span className="text-sm font-medium text-green-400">Connected</span>
                </li>
                <li className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                        <AzureIcon className="w-8 h-8"/>
                        <span className="font-medium text-white">Microsoft Azure</span>
                    </div>
                    <span className="text-sm font-medium text-green-400">Connected</span>
                </li>
                <li className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                    <div className="flex items-center space-x-3">
                        <GcpIcon className="w-8 h-8"/>
                        <span className="font-medium text-white">Google Cloud Platform</span>
                    </div>
                    <span className="text-sm font-medium text-green-400">Connected</span>
                </li>
            </ul>
             <div className="pt-5 text-right">
                <button type="button" className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg">Add New Integration</button>
            </div>
        </div>
    );

    const NotificationSettings = () => (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold leading-6 text-white">Notification Preferences</h3>
                <p className="mt-1 text-sm text-gray-400">Choose how you want to be notified.</p>
            </div>
            <fieldset className="space-y-4">
                <legend className="sr-only">Notification settings</legend>
                {['Critical Security Alerts', 'Cost Spike Warnings', 'New Optimization Recommendations', 'Weekly Summary Report'].map(item => (
                    <div key={item} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-lg">
                        <span className="text-sm font-medium text-gray-300">{item}</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                    </div>
                ))}
            </fieldset>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-2xl font-semibold text-white mb-4">Application Settings</h2>
                <p className="text-gray-400">Configure your profile, manage integrations, and set notification preferences.</p>
            </div>
            
            <div className="bg-gray-800 border border-gray-700/50 rounded-xl p-6">
                <div className="mb-6 border-b border-gray-700/50 pb-4">
                    <div className="flex space-x-2">
                        <TabButton tabId="profile">Profile</TabButton>
                        <TabButton tabId="integrations">Integrations</TabButton>
                        <TabButton tabId="notifications">Notifications</TabButton>
                    </div>
                </div>

                <div>
                    {activeTab === 'profile' && <ProfileSettings />}
                    {activeTab === 'integrations' && <IntegrationsSettings />}
                    {activeTab === 'notifications' && <NotificationSettings />}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;