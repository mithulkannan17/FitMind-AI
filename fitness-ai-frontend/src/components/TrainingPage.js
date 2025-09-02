import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { FaPlus } from 'react-icons/fa';
import LogExerciseModal from './training/LogExerciseModal';

const TrainingPage = () => {
    const [trainingData, setTrainingData] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedWorkout, setSelectedWorkout] = useState(null);
    const [exerciseToLog, setExerciseToLog] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const response = await api.get('/training/');
            setTrainingData(response.data);
        } catch (error) {
            console.error("Failed to fetch training data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setSelectedWorkout(null);
    };

    if (loading) return <p className="p-8 text-center">Loading training data...</p>;

    return (
        <>
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-dark">Training Browser</h1>
                    <p className="text-gray-600 mt-1">Explore workouts and log your sessions.</p>
                </header>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Column 1: Categories */}
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h2 className="font-bold text-lg mb-3 border-b pb-2">Categories</h2>
                        <ul className="space-y-1">
                            {trainingData.map(category => (
                                <li key={category.name} onClick={() => handleCategorySelect(category)}
                                    className={`p-2 rounded cursor-pointer ${selectedCategory?.name === category.name ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>
                                    {category.name}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2: Workouts */}
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h2 className="font-bold text-lg mb-3 border-b pb-2">Workouts</h2>
                        {selectedCategory ? (
                            <ul className="space-y-1">
                                {selectedCategory.workouts.map(workout => (
                                    <li key={workout.name} onClick={() => setSelectedWorkout(workout)}
                                        className={`p-2 rounded cursor-pointer ${selectedWorkout?.name === workout.name ? 'bg-secondary text-white' : 'hover:bg-gray-100'}`}>
                                        {workout.name}
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="text-sm text-gray-500 pt-2">Select a category to see workouts.</p>}
                    </div>

                    {/* Column 3: Exercises */}
                    <div className="bg-white p-4 rounded-lg shadow-md">
                        <h2 className="font-bold text-lg mb-3 border-b pb-2">Exercises</h2>
                        {selectedWorkout ? (
                            <ul className="space-y-2">
                                {selectedWorkout.exercises.map(exercise => (
                                    <li key={exercise.name} className="p-2 border-b flex justify-between items-center group">
                                        <div>
                                            <p className="font-semibold">{exercise.name}</p>
                                            <p className="text-xs text-gray-500">{exercise.target_muscles}</p>
                                        </div>
                                        <button onClick={() => setExerciseToLog(exercise)}
                                            className="bg-blue-100 text-blue-700 p-2 rounded-full hover:bg-blue-200 transition-opacity opacity-0 group-hover:opacity-100"
                                            title={`Log ${exercise.name}`}>
                                            <FaPlus />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : <p className="text-sm text-gray-500 pt-2">Select a workout to see exercises.</p>}
                    </div>
                </div>
            </div>

            <LogExerciseModal
                exercise={exerciseToLog}
                onClose={() => setExerciseToLog(null)}
                onLogSuccess={fetchData} // Refresh activities after logging
            />
        </>
    );
};

export default TrainingPage;