import React from 'react';
import { BellIcon } from '../constants';
import { useData } from '../context/DataContext';

const Header: React.FC = () => {
    const { searchTerm, setSearchTerm, activeView, user } = useData();
    const title = activeView.charAt(0).toUpperCase() + activeView.slice(1);

    return (
        <header className="flex-shrink-0 bg-gray-900 border-b border-gray-700/50">
            <div className="flex items-center justify-between p-4 h-16">
                <div>
                    <h1 className="text-xl font-semibold text-white">{title}</h1>
                    <p className="text-sm text-gray-400">Welcome back, {user?.name || 'Admin'}!</p>
                </div>
                <div className="flex items-center space-x-4">
                    {/* Search Bar */}
                    <div className="relative hidden md:block">
                        <input
                            type="text"
                            placeholder="Search resources..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-gray-800 border border-gray-700 text-white rounded-full py-2 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all w-64"
                        />
                         <svg className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                         {searchTerm && (
                            <button 
                                onClick={() => setSearchTerm('')} 
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-white rounded-full focus:outline-none"
                                aria-label="Clear search"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>
                         )}
                    </div>

                    <button className="p-2 rounded-full text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-white">
                        <BellIcon className="h-6 w-6" />
                    </button>

                    <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                        <img src={user?.avatarUrl} alt="User Avatar" className="w-full h-full object-cover" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
