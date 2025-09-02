import React from 'react';
import { FaCalendarAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const RecentActivityCard = ({ activities }) => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-primary">Recent Activity</h2>
                <Link to="/activity-log" className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition">
                    Add New
                </Link>
            </div>
            <div className="space-y-4">
                {activities.slice(0, 3).map((activity) => ( // Show the 3 most recent
                    <div key={activity.id} className="pl-4 py-2 border-secondary border-l-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-dark">{activity.name}</h3>
                                <p className="text-xs text-gray-500 flex items-center mt-1"><FaCalendarAlt className="mr-1.5" />{new Date(activity.date).toLocaleDateString()}</p>
                            </div>
                            <span className="text-sm font-semibold text-gray-600">{activity.duration} min</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6">
                <Link to="/activity-log" className="w-full block text-center border border-primary text-primary py-2 rounded-lg hover:bg-primary hover:text-white transition font-semibold">
                    View All Activities
                </Link>
            </div>
        </div>
    );
};

export default RecentActivityCard;