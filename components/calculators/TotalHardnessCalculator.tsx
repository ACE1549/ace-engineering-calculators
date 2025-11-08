import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { a: '', b: '', ml: '' };
const initialErrors = { a: '', b: '', ml: '' };

export const TotalHardnessCalculator: React.FC = () => {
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

        const a = parseFloat(inputs.a);
        const b = parseFloat(inputs.b);
        const ml = parseFloat(inputs.ml);

        if (ml === 0) return null;

        return ((a * b * 1000) / ml).toFixed(4);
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
                : 'border-gray-600 focus:ring-blue-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="a" className="block text-sm font-medium text-gray-400 mb-1">Volume of EDTA solution (A) (mL)</label>
                <input type="number" id="a" value={inputs.a} onChange={handleInputChange} className={inputClass('a')} placeholder="e.g., 15" />
                {errors.a && <p className="text-red-400 text-sm mt-1">{errors.a}</p>}
            </div>
            <div>
                <label htmlFor="b" className="block text-sm font-medium text-gray-400 mb-1">Molarity of EDTA solution (B)</label>
                <input type="number" id="b" value={inputs.b} onChange={handleInputChange} className={inputClass('b')} placeholder="e.g., 0.01" />
                {errors.b && <p className="text-red-400 text-sm mt-1">{errors.b}</p>}
            </div>
            <div>
                <label htmlFor="ml" className="block text-sm font-medium text-gray-400 mb-1">Volume of Sample (mL)</label>
                <input type="number" id="ml" value={inputs.ml} onChange={handleInputChange} className={inputClass('ml')} placeholder="e.g., 50" />
                {errors.ml && <p className="text-red-400 text-sm mt-1">{errors.ml}</p>}
            </div>
            {result !== null && (
                 <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400">Total Hardness</p>
                        <p className="text-3xl font-bold text-blue-400">{result} <span className="text-xl">mg/L as CaCO₃</span></p>
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};