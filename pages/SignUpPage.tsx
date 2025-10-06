import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { CloudIcon } from '../constants';

const SignUpPage: React.FC = () => {
    const { login, setActiveView } = useData();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // This is a mock sign-up. It just logs the user in directly.
        // A real implementation would create a user record.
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
                    <h2 className="mt-4 text-2xl font-semibold text-white">Create your account</h2>
                    <p className="text-gray-400">Start managing your cloud smarter, not harder.</p>
                </div>

                <div className="bg-gray-800 border border-gray-700/50 rounded-xl shadow-lg p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                         <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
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
                            Create Account
                        </button>
                    </form>
                </div>
                 <p className="text-center text-sm text-gray-400 mt-6">
                    Already have an account?{' '}
                    <button onClick={() => setActiveView('login')} className="font-medium text-blue-400 hover:text-blue-300">
                        Log in
                    </button>
                </p>
            </div>
        </div>
    );
};

export default SignUpPage;
