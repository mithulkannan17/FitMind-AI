import React, { useState, useEffect } from 'react';
import { FaPlus } from 'react-icons/fa';
import api from '../services/api';

const ActivityLog = () => {
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newActivity, setNewActivity] = useState({
        name: '',
        duration: '',
        date: new Date().toISOString().slice(0, 10),
        notes: ''
    });


    useEffect(() => {
        const fetchActivities = async () => {
            try {
                const response = await api.get('/activities/');
                setActivities(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch activities:", error);
                setLoading(false);
            }
        };
        fetchActivities();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewActivity(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {

            const response = await api.post('/activities/', newActivity);
            // Add the new activity from the response to the top of our list
            setActivities([response.data, ...activities]);

            setNewActivity({ name: '', duration: '', date: new Date().toISOString().slice(0, 10), notes: '' });
        } catch (error) {
            console.error("Failed to add activity:", error);
            alert("Failed to add activity. Please check the details.");
        }
    };

    if (loading) {
        return <div className="text-center p-8">Loading activities...</div>;
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Activity Log</h1>
                <p className="text-gray-600 mt-1">Track your workouts and stay consistent.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Form to add new activity */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-primary mb-4">Log a New Activity</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Activity Name</label>
                                <input type="text" name="name" id="name" value={newActivity.name} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" required />
                            </div>
                            <div>
                                <label htmlFor="duration" className="block text-sm font-medium text-gray-700">Duration (minutes)</label>
                                <input type="number" name="duration" id="duration" value={newActivity.duration} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" required />
                            </div>
                            <div>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                                <input type="date" name="date" id="date" value={newActivity.date} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" required />
                            </div>
                            <div>
                                <label htmlFor="notes" className="block text-sm font-medium text-gray-700">Notes (optional)</label>
                                <textarea name="notes" id="notes" value={newActivity.notes} onChange={handleChange} rows="3" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center">
                                <FaPlus className="mr-2" /> Add Activity
                            </button>
                        </form>
                    </div>
                </div>

                {/* List of past activities */}
                <div className="lg:col-span-2">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-dark mb-4">Your Past Activities</h2>
                        <ul className="space-y-4">
                            {activities.map(activity => (
                                <li key={activity.id} className="border-l-4 border-secondary p-4 bg-gray-50 rounded-r-lg">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-lg font-semibold text-gray-800">{activity.name}</h3>
                                        <span className="font-bold text-primary">{activity.duration} min</span>
                                    </div>
                                    <p className="text-sm text-gray-500">{new Date(activity.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                    {activity.notes && <p className="mt-2 text-sm text-gray-700 bg-gray-100 p-2 rounded">{activity.notes}</p>}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ActivityLog;