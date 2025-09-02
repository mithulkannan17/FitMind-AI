import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Link } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const workoutProgressData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
        {
            label: 'Overall Strength Gain',
            data: [100, 105, 112, 118],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4,
        },
    ],
};

const options = {
    responsive: true,
    plugins: {
        legend: {
            display: false, // Hide legend for a cleaner look on the dashboard
        },
    },
    scales: {
        x: {
            grid: {
                display: false,
            }
        },
        y: {
            ticks: {
                display: false,
            }
        }
    }
};

const PerformanceGraphCard = () => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-primary">Performance Trend</h2>
                <Link to="/performance" className="text-sm font-medium text-primary hover:underline">View Details →</Link>
            </div>
            <div>
                <Line data={workoutProgressData} options={options} />
            </div>
        </div>
    );
};

export default PerformanceGraphCard;