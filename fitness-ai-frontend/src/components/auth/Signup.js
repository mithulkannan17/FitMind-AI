import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ username: '', email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {

            await api.post('/register/', formData);
            alert('Signup successful! Please log in with your new account.');
            navigate('/login');
        } catch (err) {
            if (err.response && err.response.data) {

                const errorData = err.response.data;
                const errorMsg = Object.values(errorData).join('\n');
                setError(errorMsg);
            } else {
                setError('Signup failed. Please try again.');
            }
            console.error("Signup failed:", err);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-center text-dark">Create Your Account</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && <p className="text-red-500 text-sm text-center whitespace-pre-line">{error}</p>}
                    <div>
                        <label htmlFor="username" className="text-sm font-medium text-gray-700">Username</label>
                        <input type="text" name="username" id="username" required onChange={handleChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
                        <input type="email" name="email" id="email" required onChange={handleChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md" />
                    </div>
                    <div>
                        <label htmlFor="password" className="text-sm font-medium text-gray-700">Password</label>
                        <input type="password" name="password" id="password" required onChange={handleChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md" />
                    </div>
                    <button type="submit" className="w-full py-2 px-4 font-semibold text-white bg-primary rounded-md">Sign Up</button>
                </form>
                <p className="text-sm text-center text-gray-600">
                    Already have an account? <Link to="/login" className="font-medium text-primary hover:underline">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;