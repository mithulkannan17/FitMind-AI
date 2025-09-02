import React, { useState } from 'react';
import { FaCalculator } from 'react-icons/fa';

const SupplementCalculator = () => {
    const [userData, setUserData] = useState({
        weight: '75',
        goal: 'muscle_gain',
        supplement: 'protein',
    });
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUserData(prev => ({ ...prev, [name]: value }));
        setResult(null); // Reset result when inputs change
    };

    const handleCalculate = (e) => {
        e.preventDefault();
        const weightKg = parseFloat(userData.weight);
        if (isNaN(weightKg) || weightKg <= 0) {
            alert("Please enter a valid weight.");
            return;
        }

        let dosage = '';
        let instructions = '';

        // --- SIMULATED AI CALCULATION LOGIC ---
        switch (userData.supplement) {
            case 'protein':
                // General guideline: 1.6-2.2g per kg for muscle gain
                const proteinIntake = userData.goal === 'muscle_gain' ? weightKg * 1.8 : weightKg * 1.4;
                dosage = `${proteinIntake.toFixed(0)}g of Whey Protein`;
                instructions = `Mix with 250ml of water or milk. Best taken post-workout.`;
                break;
            case 'creatine':
                // Standard maintenance dose
                dosage = `5g of Creatine Monohydrate`;
                instructions = `Mix with water or your protein shake. Can be taken anytime during the day.`;
                break;
            case 'bcaa':
                // General dose before or during workout
                dosage = `5-10g of BCAAs`;
                instructions = `Mix with water and consume before or during your workout to reduce muscle fatigue.`;
                break;
            default:
                dosage = 'N/A';
                instructions = 'Please select a supplement for calculation.';
        }

        setResult({ dosage, instructions });
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-primary flex items-center">
                <FaCalculator className="mr-2" /> Supplement Calculator
            </h2>
            <form onSubmit={handleCalculate} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="weight" className="block text-sm font-medium text-gray-700">Your Weight (kg)</label>
                        <input type="number" name="weight" id="weight" value={userData.weight} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" required />
                    </div>
                    <div>
                        <label htmlFor="goal" className="block text-sm font-medium text-gray-700">Primary Goal</label>
                        <select name="goal" id="goal" value={userData.goal} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
                            <option value="muscle_gain">Muscle Gain</option>
                            <option value="fat_loss">Fat Loss</option>
                            <option value="maintenance">Maintenance</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor="supplement" className="block text-sm font-medium text-gray-700">Supplement Type</label>
                    <select name="supplement" id="supplement" value={userData.supplement} onChange={handleChange} className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md">
                        <option value="protein">Whey Protein</option>
                        <option value="creatine">Creatine</option>
                        <option value="bcaa">BCAAs</option>
                    </select>
                </div>
                <button type="submit" className="w-full bg-secondary text-white font-bold py-2 px-4 rounded-md hover:bg-green-600 transition">
                    Calculate Dosage
                </button>
            </form>

            {result && (
                <div className="mt-6 border-t pt-4">
                    <h3 className="text-lg font-semibold">Your Recommendation:</h3>
                    <div className="bg-green-50 border-l-4 border-secondary text-green-800 p-4 rounded-md mt-2">
                        <p className="font-bold text-xl">{result.dosage}</p>
                        <p className="mt-1">{result.instructions}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SupplementCalculator;