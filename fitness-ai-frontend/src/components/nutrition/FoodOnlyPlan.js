// src/components/nutrition/FoodOnlyPlan.js
import React, { useState, useEffect } from 'react';
import { FaLeaf, FaDrumstickBite, FaArrowLeft } from 'react-icons/fa';
import api from '../../services/api';

const FoodCard = ({ food }) => (
    <div className="bg-white rounded-lg shadow-md p-4 flex items-start space-x-4 border border-gray-200">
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

const FoodOnlyPlan = ({ onBack }) => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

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
                console.error("Failed to fetch food:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFoods();
    }, [filter]);

    return (
        <div className="bg-gray-50 p-4 sm:p-6 lg:p-8 rounded-xl shadow-lg border">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-primary">Food-Only Recommendations</h2>
                <button onClick={onBack} className="text-gray-500 hover:text-dark flex items-center">
                    <FaArrowLeft className="mr-2" /> Back
                </button>
            </div>
            <div className="flex items-center justify-center space-x-1 p-1 mb-6 bg-gray-200 rounded-full w-max mx-auto">
                <button onClick={() => setFilter('all')} className={`px-4 py-1 text-sm rounded-full ${filter === 'all' ? 'bg-white shadow' : ''}`}>All</button>
                <button onClick={() => setFilter('veg')} className={`px-4 py-1 text-sm rounded-full ${filter === 'veg' ? 'bg-white shadow' : ''}`}>Veg</button>
                <button onClick={() => setFilter('non-veg')} className={`px-4 py-1 text-sm rounded-full ${filter === 'non-veg' ? 'bg-white shadow' : ''}`}>Non-Veg</button>
            </div>

            {loading ? <p>Loading...</p> : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {foods.map(food => <FoodCard key={food.id} food={food} />)}
                </div>
            )}
        </div>
    );
};

export default FoodOnlyPlan;