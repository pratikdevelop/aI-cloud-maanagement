import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { CloudIcon } from '../constants';

const LoginPage: React.FC = () => {
    const { login, setActiveView } = useData();
    const [email, setEmail] = useState('admin@nimbuscloud.com');
    const [password, setPassword] = useState('password123');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, you'd have validation here
        login(email, password);
    };

    return (
        <div className="bg-gray-900 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <button onClick={() => setActiveView('landing')} className="inline-flex items-center">
                        <CloudIcon className="h-10 w-10 text-blue-500" />
                        <h1 className="text-3xl font-bold ml-2 text-white">Nimbus</h1>
                    </button>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Welcome Back</h2>
                    <p className="text-gray-400">Sign in to continue to your dashboard.</p>
                </div>

                <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="password"className="block text-sm font-medium text-gray-300">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500">
                            Log In
                        </button>
                    </form>
                </div>
                 <p className="text-center text-sm text-gray-400 mt-6">
                    Don't have an account?{' '}
                    <button onClick={() => setActiveView('signup')} className="font-medium text-blue-400 hover:text-blue-300">
                        Sign up
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
