import React from 'react';
import { 
    CloudIcon, 
    LayoutDashboardIcon, 
    ServerIcon, 
    ZapIcon, 
    CreditCardIcon, 
    ShieldIcon, 
    SettingsIcon,
    LogOutIcon
} from '../constants';
import { View } from '../types';
import { useData } from '../context/DataContext';

interface NavItem {
    id: View;
    name: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { id: 'dashboard', name: 'Dashboard', icon: <LayoutDashboardIcon /> },
    { id: 'resources', name: 'Resources', icon: <ServerIcon /> },
    { id: 'optimization', name: 'Optimization', icon: <ZapIcon /> },
    { id: 'billing', name: 'Billing', icon: <CreditCardIcon /> },
    { id: 'security', name: 'Security', icon: <ShieldIcon /> },
];

const NavLink: React.FC<{
    item: NavItem;
    active: boolean;
    onClick: (view: View) => void;
}> = ({ item, active, onClick }) => (
    <button
        onClick={() => onClick(item.id)}
        className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
            active 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-400 hover:bg-gray-700 hover:text-white'
        }`}
    >
        <span className="w-6 h-6 mr-3">{item.icon}</span>
        <span className="hidden md:block">{item.name}</span>
    </button>
);

const Sidebar: React.FC = () => {
    const { activeView, setActiveView, logout } = useData();

    return (
        <div className="flex flex-col bg-gray-900 border-r border-gray-700/50 p-3 md:p-4 md:w-64">
            <div className="flex items-center justify-center md:justify-start shrink-0 px-2 md:px-0 mb-8">
                <CloudIcon className="h-8 w-8 text-blue-500" />
                <h1 className="hidden md:block text-xl font-bold ml-2 text-white">Nimbus</h1>
            </div>

            <nav className="flex-1 flex flex-col space-y-2">
                {navItems.map((item) => (
                    <NavLink key={item.id} item={item} active={activeView === item.id} onClick={setActiveView} />
                ))}
            </nav>

            <div className="mt-auto shrink-0 space-y-2">
                 <NavLink 
                    item={{ id: 'settings', name: 'Settings', icon: <SettingsIcon />}} 
                    active={activeView === 'settings'}
                    onClick={setActiveView}
                />
                 <button
                    onClick={logout}
                    className="flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 text-gray-400 hover:bg-gray-700 hover:text-white"
                >
                    <span className="w-6 h-6 mr-3"><LogOutIcon /></span>
                    <span className="hidden md:block">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
