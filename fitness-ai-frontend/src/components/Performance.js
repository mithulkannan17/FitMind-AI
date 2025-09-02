import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';


ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);


const workoutProgressData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
        {
            label: 'Bench Press (kg)',
            data: [80, 82.5, 82.5, 85, 87.5, 90],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            fill: true,
            tension: 0.3,
        },
    ],
};

const calorieData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
        {
            label: 'Calories Consumed',
            data: [2450, 2550, 2600, 2500, 2700, 2800, 2650],
            backgroundColor: '#10B981',
        },
        {
            label: 'Calorie Goal',
            data: [2500, 2500, 2500, 2500, 2500, 2500, 2500],
            backgroundColor: '#E5E7EB',
        },
    ],
};

const activityTypeData = {
    labels: ['Strength Training', 'Cardio', 'Flexibility'],
    datasets: [
        {
            label: 'Activity Breakdown',
            data: [5, 3, 2],
            backgroundColor: ['#3B82F6', '#10B981', '#8B5CF6'], // primary, secondary, accent
            borderColor: '#FFFFFF',
            borderWidth: 2,
        },
    ],
};

const ChartCard = ({ title, children }) => (
    <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-bold text-dark mb-4">{title}</h3>
        {children}
    </div>
);

const Performance = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Performance Analytics</h1>
                <p className="text-gray-600 mt-1">Visualize your progress and stay motivated.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Workout Progression Chart */}
                <div className="lg:col-span-2">
                    <ChartCard title="Workout Progression: Main Lifts">
                        <Line data={workoutProgressData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
                    </ChartCard>
                </div>

                {/* Calorie Intake Chart */}
                <ChartCard title="Weekly Calorie Intake vs. Goal">
                    <Bar data={calorieData} options={{ responsive: true, plugins: { legend: { position: 'top' } }, scales: { y: { beginAtZero: true } } }} />
                </ChartCard>

                {/* Activity Type Breakdown */}
                <ChartCard title="Activity Type Breakdown (Last 30 Days)">
                    <div className="max-w-xs mx-auto">
                        <Doughnut data={activityTypeData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
                    </div>
                </ChartCard>
            </div>
        </div>
    );
};

export default Performance;