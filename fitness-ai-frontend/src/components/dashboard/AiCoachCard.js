import React, { useState, useEffect } from 'react';
import { FaRobot, FaDumbbell, FaAppleAlt, FaHeartbeat } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const AiCoachCard = () => {
    const [plan, setPlan] = useState(null);
    const [nutrition, setNutrition] = useState(null);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {

                const [planRes, nutritionRes] = await Promise.all([
                    api.get('/fitness-plan/'),
                    api.get('/nutrition-summary/')
                ]);
                setPlan(planRes.data);
                setNutrition(nutritionRes.data);
            } catch (error) {
                console.error("Failed to fetch AI recommendations:", error);
            }
        };
        fetchRecommendations();
    }, []);

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-primary flex items-center">
                <FaRobot className="text-accent mr-2" /> AI Coach Recommendations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Training Plan Summary */}
                <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-bold text-secondary flex items-center">
                        <FaDumbbell className="mr-2" /> Training Plan
                    </h3>
                    {plan ? (
                        <>
                            <p className="text-sm mt-2 font-semibold">Your dynamically generated plan:</p>
                            <ul className="text-xs list-disc list-inside mt-1">
                                {plan.slice(0, 2).map(p => <li key={p.id}>{p.activity_name}</li>)}
                                <li>And more...</li>
                            </ul>
                        </>
                    ) : <p className="text-sm mt-2">Loading plan...</p>}
                    <Link to="/fitness-plan" className="mt-3 text-xs text-primary font-medium hover:underline">View Full Plan →</Link>
                </div>


                <div className="border border-gray-200 rounded-lg p-4">
                    <h3 className="font-bold text-secondary flex items-center">
                        <FaAppleAlt className="mr-2" /> Nutrition Plan
                    </h3>
                    {nutrition ? (
                        <>
                            <p className="text-sm mt-2">High protein diet: {nutrition.target_calories} kcal/day</p>
                            <div className="flex justify-around mt-3">
                                <div className="text-center"><div className="text-lg font-bold">{nutrition.protein}g</div><div className="text-xs">Protein</div></div>
                                <div className="text-center"><div className="text-lg font-bold">{nutrition.carbs}g</div><div className="text-xs">Carbs</div></div>
                                <div className="text-center"><div className="text-lg font-bold">{nutrition.fat}g</div><div className="text-xs">Fats</div></div>
                            </div>
                        </>
                    ) : <p className="text-sm mt-2">Calculating targets...</p>}
                </div>

                {/* Injury Prevention */}
                <div className="md:col-span-2 bg-gray-50 rounded p-4 mt-2 flex justify-between items-center">
                    <div>
                        <h4 className="font-bold text-accent flex items-center">
                            <FaHeartbeat className="mr-2" /> Injury Prevention
                        </h4>
                        <p className="text-xs">Low risk of overtraining.</p>
                    </div>
                    <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Low Risk</div>
                </div>
            </div>
        </div>
    );
};

export default AiCoachCard;