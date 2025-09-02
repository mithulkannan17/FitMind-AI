// src/components/FoodRecommendations.js
import React, { useState, useEffect } from 'react';
import { FaLeaf, FaDrumstickBite } from 'react-icons/fa';
import api from '../services/api';

const FoodCard = ({ food }) => (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-start space-x-4">
        <div className={`p-3 rounded-full ${food.type === 'veg' ? 'bg-green-100' : 'bg-red-100'}`}>
            {food.type === 'veg' ? <FaLeaf className="text-green-500 text-2xl" /> : <FaDrumstickBite className="text-red-500 text-2xl" />}
        </div>
        <div>
            <h3 className="text-lg font-bold text-dark">{food.food_name}</h3>
            <div className="flex flex-wrap text-gray-600 text-sm mt-1">
                <span className="mr-4"><strong>Calories:</strong> {food.calories}kcal</span>
                <span className="mr-4"><strong>Protein:</strong> {food.protein}g</span>
                <span className="mr-4"><strong>Carbs:</strong> {food.carbs}g</span>
                <span><strong>Fat:</strong> {food.fat}g</span>
            </div>
        </div>
    </div>
);

const FoodRecommendations = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // 'all', 'veg', 'non-veg'

    useEffect(() => {
        const fetchFoods = async () => {
            setLoading(true);
            try {

                let url = '/food-recommendations/';
                if (filter !== 'all') {
                    url += `?type=${filter}`;
                }
                const response = await api.get(url);
                setFoods(response.data);
            } catch (error) {
                console.error("Failed to fetch food recommendations:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFoods();
    }, [filter]); // Re-run the effect when the filter changes

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-primary">Food Recommendations</h1>
                {/* Diet Toggle */}
                <div className="flex items-center space-x-1 p-1 bg-gray-200 rounded-full">
                    <button onClick={() => setFilter('all')} className={`px-4 py-1 text-sm rounded-full ${filter === 'all' ? 'bg-white shadow' : ''}`}>All</button>
                    <button onClick={() => setFilter('veg')} className={`px-4 py-1 text-sm rounded-full ${filter === 'veg' ? 'bg-white shadow' : ''}`}>Veg</button>
                    <button onClick={() => setFilter('non-veg')} className={`px-4 py-1 text-sm rounded-full ${filter === 'non-veg' ? 'bg-white shadow' : ''}`}>Non-Veg</button>
                </div>
            </div>

            {loading ? (
                <p>Loading food recommendations...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {foods.map(food => (
                        <FoodCard key={food.id} food={food} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default FoodRecommendations;