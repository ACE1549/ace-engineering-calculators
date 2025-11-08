import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type UnitSystem = 'metric' | 'imperial';

const getBMICategory = (bmi: number): { category: string; color: string } => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-400' };
    if (bmi < 25) return { category: 'Normal weight', color: 'text-green-400' };
    if (bmi < 30) return { category: 'Overweight', color: 'text-yellow-400' };
    return { category: 'Obesity', color: 'text-red-400' };
};

export const BMICalculator: React.FC = () => {
    const [system, setSystem] = useState<UnitSystem>('metric');
    const [height, setHeight] = useState('175');
    const [weight, setWeight] = useState('70');
    const [errors, setErrors] = useState({ height: '', weight: '' });

    const handleSystemChange = (newSystem: UnitSystem) => {
        triggerHapticFeedback(30);
        setSystem(newSystem);
        setErrors({ height: '', weight: '' });
        if (newSystem === 'metric') {
            setHeight('175');
            setWeight('70');
        } else {
            setHeight('69'); // 5'9" in inches
            setWeight('154'); // ~70kg in lbs
        }
    };

    const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, field: 'height' | 'weight') => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setter(value);

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [field]: 'Must be a positive number.' }));
        } else {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setSystem('metric');
        setHeight('175');
        setWeight('70');
        setErrors({ height: '', weight: '' });
    };

    const hasErrors = errors.height || errors.weight;

    const result = useMemo(() => {
        if (hasErrors) return null;

        const h = parseFloat(height);
        const w = parseFloat(weight);
        if (h <= 0 || w <= 0) return null;

        let bmi: number;
        if (system === 'metric') {
            const heightInMeters = h / 100;
            bmi = w / (heightInMeters * heightInMeters);
        } else {
            bmi = (w / (h * h)) * 703;
        }
        
        if (isNaN(bmi) || !isFinite(bmi)) return null;
        
        const categoryInfo = getBMICategory(bmi);
        return { value: bmi.toFixed(4), ...categoryInfo };
    }, [system, height, weight, hasErrors]);

    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-red-500'}`;

    return (
        <div className="space-y-4">
            <div>
                <div className="bg-gray-800 p-1 rounded-lg flex space-x-1">
                    <button onClick={() => handleSystemChange('metric')} className={`w-1/2 py-2 rounded-md font-semibold ${system === 'metric' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>Metric</button>
                    <button onClick={() => handleSystemChange('imperial')} className={`w-1/2 py-2 rounded-md font-semibold ${system === 'imperial' ? 'bg-red-600' : 'hover:bg-gray-700'}`}>Imperial</button>
                </div>
            </div>
            <div>
                <label htmlFor="height" className="block text-sm font-medium text-gray-400 mb-1">Height ({system === 'metric' ? 'cm' : 'inches'})</label>
                <input type="number" id="height" value={height} onChange={handleInputChange(setHeight, 'height')} className={inputClass('height')} />
                {errors.height && <p className="text-red-400 text-sm mt-1">{errors.height}</p>}
            </div>
            <div>
                <label htmlFor="weight" className="block text-sm font-medium text-gray-400 mb-1">Weight ({system === 'metric' ? 'kg' : 'lbs'})</label>
                <input type="number" id="weight" value={weight} onChange={handleInputChange(setWeight, 'weight')} className={inputClass('weight')} />
                {errors.weight && <p className="text-red-400 text-sm mt-1">{errors.weight}</p>}
            </div>

            {result && (
                <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400">Your BMI</p>
                        <p className={`text-5xl font-bold ${result.color}`}>{result.value}</p>
                        <p className={`text-xl font-semibold ${result.color}`}>{result.category}</p>
                    </div>
                </>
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