import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { m: '', v: '' };
const initialErrors = { m: '', v: '' };

export const DensityCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        if (value.trim() === '') {
             setErrors(prev => ({ ...prev, [id]: '' }));
             return;
        }

        const numValue = parseFloat(value);
        if (isNaN(numValue) || numValue <= 0) {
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
    const hasAllInputs = Object.values(inputs).every(i => (i as string).trim() !== '');

    const result = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;
        const m = parseFloat(inputs.m);
        const v = parseFloat(inputs.v);
        if (v === 0) return null;
        return (m / v).toFixed(4);
    }, [inputs, hasErrors, hasAllInputs]);

    useEffect(() => {
        if (result !== null && result !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result;
    }, [result]);

    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${
            errors[field]
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-600 focus:ring-gray-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="m" className="block text-sm font-medium text-gray-400 mb-1">Mass (m) (grams)</label>
                <input type="number" id="m" value={inputs.m} onChange={handleInputChange} className={inputClass('m')} placeholder="e.g., 850" />
                {errors.m && <p className="text-red-400 text-sm mt-1">{errors.m}</p>}
            </div>
            <div>
                <label htmlFor="v" className="block text-sm font-medium text-gray-400 mb-1">Volume (v) (milliliters)</label>
                <input type="number" id="v" value={inputs.v} onChange={handleInputChange} className={inputClass('v')} placeholder="e.g., 1000" />
                {errors.v && <p className="text-red-400 text-sm mt-1">{errors.v}</p>}
            </div>
            {result !== null && (
                 <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400">Density (ρ)</p>
                        <p className="text-3xl font-bold text-gray-400">{result} <span className="text-xl">g/mL</span></p>
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};