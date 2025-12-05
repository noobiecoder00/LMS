import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAppDispatch } from '../../hooks/useRedux';
import { login } from '../../features/auth/auth.slice';
import bgImage from '../../assets/images/bg.jpeg';
import digitalIndiaLogo from '../../assets/images/Digital_India_logo.png';
import makeInIndiaLogo from '../../assets/images/Make_In_India.png';
import tdsplLogo from '../../assets/images/tsdpl_logo.png';
import tataLogo from '../../assets/images/tata.png';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const [loginType, setLoginType] = useState<'employee' | 'workforce' | ''>('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Mock authentication - replace with real API call
        setTimeout(() => {
            if (username === 'admin' && password === 'admin123') {
                dispatch(
                    login({
                        user: {
                            id: '1',
                            username: 'admin',
                            email: 'admin@lms.com',
                            fullName: 'Admin User',
                            role: 'admin',
                        },
                        token: 'mock-jwt-token',
                    })
                );
                navigate('/dashboard');
            } else {
                setError('Invalid username or password');
            }
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="flex h-screen">
            {/* Left Side - Background Image */}
            <div
                className="hidden lg:block lg:w-3/4 h-full bg-cover bg-center relative"
                style={{
                    backgroundImage: `url(${bgImage})`,
                }}
            >
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-900/40 to-indigo-900/40"></div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/4 h-full bg-white flex flex-col justify-between shadow-2xl px-8 py-6 overflow-y-auto">
                {/* Logo Section */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center">
                        <img
                            src={tdsplLogo}
                            alt="TDSPL Logo"
                            className="w-[150px] h-auto object-contain"
                        />
                    </div>

                    <div className="flex items-center">
                        <img
                            src={tataLogo}
                            alt="Tata Logo"
                            className="w-[70px] h-auto object-contain"
                        />
                    </div>
                </div>


                {/* Login Form */}
                <div className="flex-1 flex flex-col justify-center">
                    <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
                        LMS for Blue-Collared Workforce
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        {/* Login Type Selection */}
                        <div>
                            <label className="block text-gray-700 font-medium mb-3">Login Type</label>
                            <div className="flex gap-6">
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="login_type"
                                        value="employee"
                                        checked={loginType === 'employee'}
                                        onChange={(e) => setLoginType(e.target.value as 'employee')}
                                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                        required
                                    />
                                    <span className="ml-2 text-gray-700">Employee</span>
                                </label>
                                <label className="inline-flex items-center cursor-pointer">
                                    <input
                                        type="radio"
                                        name="login_type"
                                        value="workforce"
                                        checked={loginType === 'workforce'}
                                        onChange={(e) => setLoginType(e.target.value as 'workforce')}
                                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-gray-700">CW</span>
                                </label>
                            </div>
                        </div>

                        {/* Username Field - Shows after login type selected */}
                        {loginType && (
                            <div className="animate-slide-in-up">
                                <label htmlFor="username" className="block text-gray-700 font-medium mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    id="username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    placeholder="Enter Username"
                                    required
                                />
                            </div>
                        )}

                        {/* Password Field - Shows after login type selected */}
                        {loginType && (
                            <div className="animate-slide-in-up">
                                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Enter Password"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                    >
                                        {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Submit Buttons */}
                        {loginType && (
                            <div className="space-y-3 pt-2 animate-slide-in-up">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                                <button
                                    type="button"
                                    className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                                >
                                    Forgot Password?
                                </button>
                            </div>
                        )}

                        {/* Demo Credentials */}
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                            <p className="text-xs text-blue-800 font-medium mb-1">Demo Credentials:</p>
                            <p className="text-xs text-blue-700">Username: <code className="bg-blue-100 px-1.5 py-0.5 rounded">admin</code></p>
                            <p className="text-xs text-blue-700">Password: <code className="bg-blue-100 px-1.5 py-0.5 rounded">admin123</code></p>
                        </div>
                    </form>
                </div>

                {/* Footer Logos and Copyright */}
                <div className="mt-6">
                    <div className="flex justify-center items-center gap-6 mb-4">
                        <div className="text-center">
                            <img
                                src={digitalIndiaLogo}
                                alt="Digital India"
                                className="h-16 w-auto object-contain"
                            />
                        </div>
                        <div className="text-center">
                            <img
                                src={makeInIndiaLogo}
                                alt="Make in India"
                                className="h-16 w-auto object-contain"
                            />
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-500">
                        Powered by Anmoul Infomatics Pvt. Ltd.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
