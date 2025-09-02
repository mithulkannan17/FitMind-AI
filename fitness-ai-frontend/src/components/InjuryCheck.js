import React, { useState } from 'react';
import { FaStethoscope, FaExclamationTriangle, FaUndo } from 'react-icons/fa';
import api from '../services/api';

const InjuryCheck = () => {
    const [bodyPart, setBodyPart] = useState('');
    const [symptoms, setSymptoms] = useState([]);
    const [result, setResult] = useState(null);

    const handleSymptomChange = (e) => {
        const { value, checked } = e.target;
        setSymptoms(prev => checked ? [...prev, value] : prev.filter(symptom => symptom !== value));
    };

    const handleCheckSymptoms = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/injury-check/', {
                body_part: bodyPart,
                symptoms: symptoms
            });
            setResult(response.data);
        } catch (error) {
            console.error("Failed to check injury:", error);
            alert("Could not get a result. Please try again.");
        }
    };

    const handleReset = () => {
        setBodyPart('');
        setSymptoms([]);
        setResult(null);
        document.querySelectorAll('input[type=checkbox]').forEach(el => el.checked = false);
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg-p-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-dark">Injury Symptom Checker</h1>
            </header>
            <div className="flex justify-center">
                <div className="w-full max-w-lg bg-white p-8 rounded-lg shadow-md">
                    {/* ... (Disclaimer and Form JSX remains the same) ... */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 text-yellow-700 p-4 mb-6 rounded-md">
                        <div className="flex">
                            <FaExclamationTriangle className="h-5 w-5 mr-3" />
                            <div>
                                <p className="font-bold">Disclaimer</p>
                                <p className="text-sm">This tool is not a substitute for professional medical advice.</p>
                            </div>
                        </div>
                    </div>
                    <form onSubmit={handleCheckSymptoms} className="space-y-6">
                        <div>
                            <label htmlFor="bodyPart" className="block text-lg font-medium text-gray-700">Affected Body Part</label>
                            <select id="bodyPart" value={bodyPart} onChange={(e) => setBodyPart(e.target.value)} className="mt-2 block w-full pl-3 pr-10 py-2 rounded-md" required>
                                <option value="">-- Select a part --</option>
                                <option value="Shoulder">Shoulder</option>
                                <option value="Knee">Knee</option>
                                <option value="Ankle">Ankle</option>
                                <option value="Elbow">Elbow</option>
                                <option value="Wrist">Wrist</option>
                                <option value="Lower Back">Lower Back</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-lg font-medium text-gray-700">Symptoms</label>
                            <div className="mt-2 space-y-2">
                                <div className="flex items-start"><input id="sharp_pain" type="checkbox" value="sharp pain" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="sharp_pain" className="ml-3 text-sm text-gray-700">Sharp, sudden pain</label></div>
                                <div className="flex items-start"><input id="swelling" type="checkbox" value="swelling" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="swelling" className="ml-3 text-sm text-gray-700">Visible swelling</label></div>
                                <div className="flex items-start"><input id="limited_motion" type="checkbox" value="limited movement" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="limited_motion" className="ml-3 text-sm text-gray-700">Limited range of motion</label></div>
                                <div className="flex items-start"><input id="popping_sound" type="checkbox" value="popping sound" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="popping_sound" className="ml-3 text-sm text-gray-700">A "popping" sound</label></div>
                                <div className="flex items-start"><input id="dull_ache" type="checkbox" value="dull ache" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="dull_ache" className="ml-3 text-sm text-gray-700">Dull ache</label></div>
                                <div className="flex items-start"><input id="weak_grip" type="checkbox" value="weak grip" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="weak_grip" className="ml-3 text-sm text-gray-700">Weak grip</label></div>
                                <div className="flex items-start"><input id="stiffness" type="checkbox" value="stiffness" onChange={handleSymptomChange} className="h-4 w-4 text-primary border-gray-300 rounded mt-1" /><label htmlFor="stiffness" className="ml-3 text-sm text-gray-700">Stiffness</label></div>
                            </div>
                        </div>
                        <button type="submit" className="w-full flex justify-center py-3 px-4 rounded-md shadow-sm text-lg font-medium text-white bg-primary hover:bg-blue-700">
                            <FaStethoscope className="mr-3 h-6 w-6" /> Check Symptoms
                        </button>
                    </form>

                    {/* --- UPDATED RESULT DISPLAY LOGIC --- */}
                    {result && (
                        <div className="mt-8 border-t pt-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-dark">Analysis Result</h2>
                                <button onClick={handleReset} className="text-sm text-gray-500 hover:text-dark flex items-center"><FaUndo className="mr-1" /> Reset</button>
                            </div>

                            {/* Case 1: Direct match(es) found (response is an array) */}
                            {Array.isArray(result) && result.map(injury => (
                                <div key={injury.id || injury.injury_name} className="mt-4 bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-bold text-lg text-red-600">Probable Injury: {injury.injury_name}</h3>
                                    <p className="mt-2 text-gray-700">{injury.first_aid}</p>
                                </div>
                            ))}

                            {/* Case 2: No direct match, but suggestions are available */}
                            {result.message && (
                                <div className="mt-4 bg-blue-50 p-4 rounded-lg">
                                    <h3 className="font-bold text-lg text-blue-800">{result.message}</h3>
                                    <ul className="list-disc list-inside mt-2 space-y-1">
                                        {result.possible_injuries.map(injury => (
                                            <li key={injury.id || injury.injury_name} className="text-sm">
                                                <strong>{injury.injury_name}</strong> (Common symptoms: {injury.symptoms})
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Case 3: A single "No Injuries Found" message */}
                            {result.injury_name === 'No Injuries Found' && (
                                <div className="mt-4 bg-gray-50 p-4 rounded-lg">
                                    <h3 className="font-bold text-lg text-gray-800">{result.injury_name}</h3>
                                    <p className="mt-2 text-gray-700">{result.advice}</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InjuryCheck;