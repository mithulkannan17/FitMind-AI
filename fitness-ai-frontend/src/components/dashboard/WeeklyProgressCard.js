import React from 'react';

const ProgressCircle = ({ percentage }) => {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    return (
        <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="50" cy="50" />
            <circle className="text-primary" strokeWidth="10" strokeLinecap="round" stroke="currentColor" fill="transparent" r={radius} cx="50" cy="50" style={{ strokeDasharray: circumference, strokeDashoffset: offset, transform: 'rotate(-90deg)', transformOrigin: '50% 50%', transition: 'stroke-dashoffset 0.5s ease-in-out' }} />
            <text x="50" y="50" className="font-bold text-xl text-primary" textAnchor="middle" dy=".3em">{percentage}%</text>
        </svg>
    );
};

const WeeklyProgressCard = () => {
    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-primary">Weekly Progress</h2>
            <div className="flex items-center justify-center mb-4"><div className="relative w-32 h-32"><ProgressCircle percentage={78} /></div><div className="ml-6"><div className="text-lg font-bold">Plan Completion</div><div className="text-sm text-gray-600">4 of 5 workouts completed</div></div></div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
                <div><div className="text-lg font-bold">5h 30m</div><div className="text-xs">Training Time</div></div>
                <div><div className="text-lg font-bold">98%</div><div className="text-xs">Nutrition Goal</div></div>
                <div><div className="text-lg font-bold">+2.1kg</div><div className="text-xs">Muscle Gain</div></div>
                <div><div className="text-lg font-bold">-1.2%</div><div className="text-xs">Body Fat</div></div>
            </div>
        </div>
    );
};
export default WeeklyProgressCard;