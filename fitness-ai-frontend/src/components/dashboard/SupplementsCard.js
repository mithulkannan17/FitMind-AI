import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCapsules, FaPills, FaUtensils } from 'react-icons/fa';
import api from '../../services/api';
import SupplementModal from './SupplementModal';

const iconMap = {
    "Whey Protein": <FaCapsules />,
    "Creatine Monohydrate": <FaPills />,
    "Multivitamin": <FaCapsules />
};

const colorMap = {
    "Whey Protein": "green",
    "Creatine Monohydrate": "purple",
    "Multivitamin": "blue"
};

const SupplementItem = ({ supplement, onClick }) => (
    <div
        onClick={onClick}
        className={`flex items-start p-3 bg-${colorMap[supplement.name] || 'gray'}-50 rounded-lg cursor-pointer hover:shadow-md transition`}
    >
        <div className="bg-gray-100 rounded-lg p-2 mr-3">
            {React.cloneElement(iconMap[supplement.name] || <FaPills />, { className: `text-${colorMap[supplement.name] || 'gray'}-500 text-xl` })}
        </div>
        <div>
            <h3 className="font-bold">{supplement.name}</h3>
            <div className="text-sm">{supplement.dosage}</div>
        </div>
    </div>
);

const SupplementsCard = ({ onSwitchToFoodPlan }) => {
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSupplement, setSelectedSupplement] = useState(null);

    useEffect(() => {
        const fetchRecommendations = async () => {
            try {
                const response = await api.get('/supplement-recommendations/');
                setRecommendations(response.data);
            } catch (error) {
                console.error("Failed to fetch supplement recommendations:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRecommendations();
    }, []);

    if (loading) {
        return <div className="bg-white rounded-xl shadow-md p-6">Loading recommendations...</div>;
    }

    return (
        <>
            <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold mb-4 text-primary">Supplement Recommendations</h2>
                <div className="space-y-3">
                    {recommendations.map(rec => (
                        <SupplementItem
                            key={rec.name}
                            supplement={rec}
                            onClick={() => setSelectedSupplement(rec)}
                        />
                    ))}
                </div>
                <div className="mt-4 pt-4 border-t">
                    {onSwitchToFoodPlan ? (
                        <button onClick={onSwitchToFoodPlan} className="flex items-center text-secondary font-medium hover:underline">
                            <FaUtensils className="mr-2" /> Switch to Food-only Plan
                        </button>
                    ) : (
                        <Link to="/food-recommendations" className="flex items-center text-secondary font-medium hover:underline">
                            <FaUtensils className="mr-2" /> View Food-only Plan
                        </Link>
                    )}
                </div>
            </div>

            <SupplementModal
                supplement={selectedSupplement}
                onClose={() => setSelectedSupplement(null)}
            />
        </>
    );
};

export default SupplementsCard;