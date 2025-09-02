import React, { useState, useEffect } from 'react';
import { FaRunning, FaUtensils, FaCheckCircle } from 'react-icons/fa';
import api from '../services/api';

const FitnessPlan = () => {
    const [plan, setPlan] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                const response = await api.get('/fitness-plan/');
                setPlan(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch fitness plan:", error);
                setLoading(false);
            }
        };
        fetchPlan();
    }, []);

    if (loading) {
        return <div className="text-center p-8">Loading your fitness plan...</div>;
    }

    if (!plan) {
        return <div className="text-center p-8">Could not load fitness plan.</div>;
    }

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Your Fitness Plan</h1>
            </header>
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-primary mb-4 flex items-center"><FaRunning className="mr-3" /> Weekly Schedule</h2>
                {/* This part assumes the API returns a list of activities */}
                <ul className="space-y-2">
                    {plan.map(activity => (
                        <li key={activity.activity_name}><strong>{activity.category}:</strong> {activity.activity_name}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default FitnessPlan;