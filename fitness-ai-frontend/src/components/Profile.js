import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Profile = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const [profileData, setProfileData] = useState({
        first_name: '',
        last_name: '',
        gender: '',
        age: '',
        weight: '',
        height: '',
        goal: 'muscle_gain',
        activityLevel: 'active',
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/profile/');
                setProfileData(response.data);
            } catch (error) {
                console.error('Failed to fetch profile', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setProfileData({ ...profileData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put('/profile/', profileData);
            alert('Profile updated successfully!');
            navigate('/');
        } catch (error) {
            console.error('Failed to update profile', error);
            alert('Failed to update profile.');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (loading) {
        return <div className="text-center p-8">Loading profile...</div>;
    }

    return (
        // ... JSX for your form remains exactly the same ...
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Your Fitness Profile</h1>
            </header>

            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="first_name" className="block text-sm font-medium text-gray-700">First Name</label>
                            <input type="text" name="first_name" id="first_name" value={profileData.first_name || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="last_name" className="block text-sm font-medium text-gray-700">Last Name</label>
                            <input type="text" name="last_name" id="last_name" value={profileData.last_name || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="gender" className="block text-sm font-medium text-gray-700">Gender</label>
                            <select name="gender" id="gender" value={profileData.gender || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md">
                                <option value="">Select...</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="age" className="block text-sm font-medium text-gray-700">Age</label>
                            <input type="number" name="age" id="age" value={profileData.age || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="weight" className="block text-sm font-medium text-gray-700">Weight (kg)</label>
                            <input type="number" step="0.1" name="weight" id="weight" value={profileData.weight || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div>
                            <label htmlFor="height" className="block text-sm font-medium text-gray-700">Height (cm)</label>
                            <input type="number" step="0.1" name="height" id="height" value={profileData.height || ''} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Activity Level</label>
                            <select name="activityLevel" id="activityLevel" value={profileData.activityLevel} onChange={handleChange} className="mt-1 w-full px-3 py-2 border rounded-md">
                                <option value="sedentary">Sedentary</option>
                                <option value="active">Active</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Goal</label>
                            <div className="flex flex-wrap gap-4">
                                <div className="flex items-center">
                                    <input type="radio" id="muscle_gain" name="goal" value="muscle_gain" checked={profileData.goal === 'muscle_gain'} onChange={handleChange} className="h-4 w-4 text-primary border-gray-300" />
                                    <label htmlFor="muscle_gain" className="ml-2 block text-sm text-gray-900">Muscle Gain</label>
                                </div>
                                <div className="flex items-center">
                                    <input type="radio" id="fat_loss" name="goal" value="fat_loss" checked={profileData.goal === 'fat_loss'} onChange={handleChange} className="h-4 w-4 text-primary border-gray-300" />
                                    <label htmlFor="fat_loss" className="ml-2 block text-sm text-gray-900">Fat Loss</label>
                                </div>
                                <div className="flex items-center">
                                    <input type="radio" id="maintenance" name="goal" value="maintenance" checked={profileData.goal === 'maintenance'} onChange={handleChange} className="h-4 w-4 text-primary border-gray-300" />
                                    <label htmlFor="maintenance" className="ml-2 block text-sm text-gray-900">Maintenance</label>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-md">Save Changes</button>
                </form>
                <div className="mt-6 border-t pt-6">
                    <button onClick={handleLogout} className="w-full bg-red-500 text-white font-bold py-3 px-4 rounded-md">Log Out</button>
                </div>
            </div>
        </div>
    );
};

export default Profile;