
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    distance: '500',
    fuel: '40',
};

const initialErrors = {
    distance: '',
    fuel: '',
};

export const FuelEconomyCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: 'distance' | 'fuel', value: string };
        setInputs(prev => ({...prev, [id]: value}));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;
        const d = parseFloat(inputs.distance);
        const f = parseFloat(inputs.fuel);
        if (d <= 0 || f <= 0 || isNaN(d) || isNaN(f)) return null;

        return { value: ((f / d) * 100).toFixed(4), unit: 'L/100km' };
    }, [inputs, hasErrors]);

    const inputClass = (field: keyof typeof errors) => 
        `w-full bg-gray-700 border rounded p-2 focus:ring-2 ${errors[field] ? 'border-red-500 focus:ring-blue-500' : 'border-gray-600 focus:ring-blue-500'}`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="distance" className="block text-sm font-medium text-gray-400 mb-1">Distance Driven (km)</label>
                <input type="number" id="distance" value={inputs.distance} onChange={handleInputChange} className={inputClass('distance')} />
                {errors.distance && <p className="text-red-400 text-sm mt-1">{errors.distance}</p>}
            </div>
             <div>
                <label htmlFor="fuel" className="block text-sm font-medium text-gray-400 mb-1">Fuel Used (liters)</label>
                <input type="number" id="fuel" value={inputs.fuel} onChange={handleInputChange} className={inputClass('fuel')} />
                {errors.fuel && <p className="text-red-400 text-sm mt-1">{errors.fuel}</p>}
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Fuel Economy</p>
                    <p className="text-4xl font-bold text-blue-400">{result.value} <span className="text-2xl">{result.unit}</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
