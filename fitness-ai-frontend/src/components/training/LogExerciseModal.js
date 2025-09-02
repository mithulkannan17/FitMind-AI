import React,
{
    useState
}
    from 'react';
import {
    FaTimes
}
    from 'react-icons/fa';
import api from '../../services/api';

const LogExerciseModal = ({
    exercise,
    onClose,
    onLogSuccess
}) => {
    if (!exercise) return null;

    const [formData, setFormData] = useState({
        duration: '',
        notes: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const activityData = {
                name: exercise.name,
                duration: parseInt(formData.duration),
                date: new Date().toISOString().slice(0, 10),
                notes: formData.notes
            };
            await api.post('/activities/', activityData);
            alert(`${exercise.name} logged successfully!`);
            onLogSuccess();
            onClose();
        } catch (err) {
            setError('Failed to log activity. Please try again.');
            console.error("Logging failed:", err);
        }
    };

    return (< div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50" > < div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md relative" > < button onClick={
        onClose
    }
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" > < FaTimes /> < /button> < h2 className="text-2xl font-bold text-primary mb-4" > Log: {
            exercise.name
        } < /h2> < form onSubmit={
            handleSubmit
        }
            className="space-y-4" > {
                    error && < p className="text-red-500 text-sm text-center" > {
                        error
                    } < /p>} < div > < label htmlFor="duration"
                        className="block text-sm font-medium text-gray-700" > Duration(minutes) < /label> < input type="number"
                            name="duration"
                            id="duration"
                            value={
                                formData.duration
                            }
                            onChange={
                                handleChange
                            }
                            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                            required /> < /div> < div > < label htmlFor="notes"
                                className="block text-sm font-medium text-gray-700" > Notes(optional) < /label> < textarea name="notes"
                                    id="notes"
                                    value={
                                        formData.notes
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    rows="3"
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md" > < /textarea> < /div> < button type="submit"
                                        className="w-full bg-primary text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700" > Log Workout < /button> < /form > < /div> < /div > );
};

                                        export default LogExerciseModal;