
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

export const WaterIntakeCalculator: React.FC = () => {
    const [weight, setWeight] = useState('70');
    const [activity, setActivity] = useState('moderate'); // light, moderate, active
    const [error, setError] = useState('');

    const handleReset = () => {
        triggerHapticFeedback(40);
        setWeight('70');
        setActivity('moderate');
        setError('');
    };

    const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setWeight(value);
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setError('Weight must be a positive number.');
        } else {
            setError('');
        }
    };

    const result = useMemo(() => {
        if (error) return null;
        const w = parseFloat(weight);
        if (w <= 0 || isNaN(w)) return null;

        let baseIntake = w * 33; // Base intake in ml

        if (activity === 'light') baseIntake += 350;
        if (activity === 'moderate') baseIntake += 700;
        if (activity === 'active') baseIntake += 1050;

        return {
            liters: (baseIntake / 1000).toFixed(4),
            ounces: (baseIntake * 0.033814).toFixed(4),
        };
    }, [weight, activity, error]);
    
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-red-500'}`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-400 mb-1">Your Weight (kg)</label>
                <input type="number" id="weight" value={weight} onChange={handleWeightChange} className={inputClass} />
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Daily Activity Level</label>
                <select value={activity} onChange={e => setActivity(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-red-500">
                    <option value="light">Light (little to no exercise)</option>
                    <option value="moderate">Moderate (exercise 3-5 days/week)</option>
                    <option value="active">Active (intense exercise 6-7 days/week)</option>
                </select>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Recommended Daily Water Intake</p>
                    <p className="text-3xl font-bold text-red-400">{result.liters} Liters</p>
                    <p className="text-lg text-red-300">or {result.ounces} Ounces</p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-red-700 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
