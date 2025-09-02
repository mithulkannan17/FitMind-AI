import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Import Link
import SupplementCalculator from './nutrition/SupplementCalculator';
import SupplementsCard from './dashboard/SupplementsCard';
import { FaLeaf, FaDrumstickBite } from 'react-icons/fa';
import api from '../services/api';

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
            </div>
        </div>
    </div>
);

const Nutrition = () => {
    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFoods = async () => {
            try {
                const response = await api.get('/food-recommendations/');
                setFoods(response.data); // Fetch all foods
            } catch (error) {
                console.error("Failed to fetch food:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFoods();
    }, []);

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Nutrition Hub</h1>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <SupplementCalculator />

                    <div className="bg-white rounded-xl shadow-md p-6">
                        <h2 className="text-xl font-bold text-primary mb-4">Food Recommendations Preview</h2>
                        {loading ? <p>Loading...</p> : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {foods.slice(0, 4).map(food => ( // Show only the first 4
                                    <FoodCard key={food.id} food={food} />
                                ))}
                            </div>
                        )}
                        <div className="text-center mt-6">
                            <Link to="/food-recommendations" className="text-primary font-semibold hover:underline">
                                See More →
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                        <SupplementsCard />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Nutrition;