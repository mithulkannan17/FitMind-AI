import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import AiCoachCard from './dashboard/AiCoachCard';
import WeeklyProgressCard from './dashboard/WeeklyProgressCard';
import SupplementsCard from './dashboard/SupplementsCard';
import ProfileCard from './dashboard/ProfileCard';
import RecentActivityCard from './dashboard/RecentActivityCard';
import PerformanceGraphCard from './dashboard/PerformanceGraphCard';

const Dashboard = () => {

    const { user: profile } = useAuth();
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchActivities = async () => {
            try {

                const activitiesRes = await api.get('/activities/');
                setActivities(activitiesRes.data);
            } catch (error) {
                console.error("Failed to load dashboard activities:", error);
            } finally {
                setLoading(false);
            }
        };

        if (profile) { // Only fetch activities if the user profile has loaded
            fetchActivities();
        } else {
            setLoading(false); // If no profile, stop loading
        }
    }, [profile]); // Re-run if the profile object changes

    if (loading) {
        return <div className="text-center p-8">Loading Dashboard...</div>;
    }


    const welcomeName = (profile?.first_name && profile?.last_name)
        ? `${profile.first_name} ${profile.last_name}`
        : profile?.user?.username;

    return (
        <div className="bg-gray-100 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Welcome back, {welcomeName}!</h1>
                    <p className="text-gray-600 mt-1">Here's your AI-powered fitness overview.</p>
                </header>
                <div className="space-y-6">
                    <ProfileCard profile={profile} />
                    <AiCoachCard />
                    <SupplementsCard />
                    <RecentActivityCard activities={activities} />
                    <PerformanceGraphCard />
                    <WeeklyProgressCard />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;