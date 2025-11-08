import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { R1: '10', R2: '47', C: '0.1' };
const initialErrors = { R1: '', R2: '', C: '' };

export const Timer555Calculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Value must be positive.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e !== '');
    const hasAllInputs = Object.values(inputs).every(v => (v as string).trim() !== '');

    const result = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;

        const R1 = parseFloat(inputs.R1) * 1000; // kΩ to Ω
        const R2 = parseFloat(inputs.R2) * 1000; // kΩ to Ω
        const C = parseFloat(inputs.C) * 1e-6;   // μF to F

        const frequency = 1.44 / ((R1 + 2 * R2) * C);
        const period = 1 / frequency;
        const dutyCycle = ((R1 + R2) / (R1 + 2 * R2)) * 100;

        return {
            frequency: frequency.toFixed(2),
            period: period.toFixed(4),
            dutyCycle: dutyCycle.toFixed(2),
        };
    }, [inputs, hasErrors, hasAllInputs]);
    
    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${
            errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-fuchsia-500'
        }`;
        
    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="R1" className="block text-sm font-medium text-gray-400 mb-1">Resistance 1 (R₁) in kΩ</label>
                <input type="number" id="R1" value={inputs.R1} onChange={handleInputChange} className={inputClass('R1')} />
                {errors.R1 && <p className="text-red-400 text-sm mt-1">{errors.R1}</p>}
            </div>
            <div>
                <label htmlFor="R2" className="block text-sm font-medium text-gray-400 mb-1">Resistance 2 (R₂) in kΩ</label>
                <input type="number" id="R2" value={inputs.R2} onChange={handleInputChange} className={inputClass('R2')} />
                {errors.R2 && <p className="text-red-400 text-sm mt-1">{errors.R2}</p>}
            </div>
            <div>
                <label htmlFor="C" className="block text-sm font-medium text-gray-400 mb-1">Capacitance (C) in μF</label>
                <input type="number" id="C" value={inputs.C} onChange={handleInputChange} className={inputClass('C')} />
                {errors.C && <p className="text-red-400 text-sm mt-1">{errors.C}</p>}
            </div>
            {result && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <div className="grid grid-cols-3 gap-2">
                        <div>
                            <p className="text-gray-400 text-sm">Frequency</p>
                            <p className="text-2xl font-bold text-fuchsia-400">{result.frequency} <span className="text-lg">Hz</span></p>
                        </div>
                         <div>
                            <p className="text-gray-400 text-sm">Period</p>
                            <p className="text-2xl font-bold text-fuchsia-400">{result.period} <span className="text-lg">s</span></p>
                        </div>
                         <div>
                            <p className="text-gray-400 text-sm">Duty Cycle</p>
                            <p className="text-2xl font-bold text-fuchsia-400">{result.dutyCycle} <span className="text-lg">%</span></p>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-fuchsia-700 hover:bg-fuchsia-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};