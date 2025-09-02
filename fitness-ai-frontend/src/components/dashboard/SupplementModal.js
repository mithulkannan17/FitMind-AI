import React from 'react';
import { FaTimes } from 'react-icons/fa';

const SupplementModal = ({ supplement, onClose }) => {
    if (!supplement) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
                    <FaTimes />
                </button>
                <h2 className="text-2xl font-bold text-primary mb-4">{supplement.name}</h2>
                <div>
                    <h3 className="font-bold text-dark">Dosage:</h3>
                    <p className="mb-4 text-gray-700">{supplement.dosage}</p>

                    <h3 className="font-bold text-dark">Instructions:</h3>
                    <p className="text-gray-700">{supplement.details}</p>
                </div>
            </div>
        </div>
    );
};

export default SupplementModal;