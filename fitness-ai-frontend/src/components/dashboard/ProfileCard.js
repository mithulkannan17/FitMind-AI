import React from 'react';
import { Link } from 'react-router-dom';

const ProfileCard = ({ profile }) => {

    if (!profile) {
        return (
            <div className="bg-white rounded-xl shadow-md p-6 animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="flex items-center space-x-4">
                    <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </div>
                </div>
            </div>
        );
    }

    // --- UPDATED LOGIC FOR INITIALS ---
    const firstName = profile.first_name || '';
    const lastName = profile.last_name || '';
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    const fullName = `${firstName} ${lastName}`.trim() || profile.user?.username;

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-primary">Your Fitness Profile</h2>
                <Link to="/profile" className="text-sm font-medium text-primary hover:underline">Edit →</Link>
            </div>

            <div className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-primary text-white flex items-center justify-center rounded-lg">
                        <span className="text-4xl font-bold">{initials || 'ME'}</span>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-lg text-dark">{fullName}</h3>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                        <span>Age: <span className="font-medium text-gray-800">{profile.age}</span></span>
                        <span>Weight: <span className="font-medium text-gray-800">{profile.weight}kg</span></span>
                        <span>Height: <span className="font-medium text-gray-800">{profile.height}cm</span></span>
                        <span>Goal: <span className="font-medium text-gray-800">{profile.goal}</span></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileCard;