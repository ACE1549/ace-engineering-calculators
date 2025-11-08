import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { a: '', n: '', ml: '' };
const initialErrors = { a: '', n: '', ml: '' };

export const ChlorideCalculator: React.FC = () => {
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
        const n = parseFloat(inputs.n);
        const ml = parseFloat(inputs.ml);

        if (ml === 0) return null;

        return ((a * n * 35.45 * 1000) / ml).toFixed(4);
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
                <label htmlFor="a" className="block text-sm font-medium text-gray-400 mb-1">Volume of AgNO₃ titrant (A) (mL)</label>
                <input type="number" id="a" value={inputs.a} onChange={handleInputChange} className={inputClass('a')} placeholder="e.g., 10" />
                {errors.a && <p className="text-red-400 text-sm mt-1">{errors.a}</p>}
            </div>
            <div>
                <label htmlFor="n" className="block text-sm font-medium text-gray-400 mb-1">Normality of AgNO₃ (N)</label>
                <input type="number" id="n" value={inputs.n} onChange={handleInputChange} className={inputClass('n')} placeholder="e.g., 0.0141" />
                {errors.n && <p className="text-red-400 text-sm mt-1">{errors.n}</p>}
            </div>
            <div>
                <label htmlFor="ml" className="block text-sm font-medium text-gray-400 mb-1">Volume of Sample (mL)</label>
                <input type="number" id="ml" value={inputs.ml} onChange={handleInputChange} className={inputClass('ml')} placeholder="e.g., 100" />
                {errors.ml && <p className="text-red-400 text-sm mt-1">{errors.ml}</p>}
            </div>
            {result !== null && (
                 <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400">Chloride (as Cl⁻)</p>
                        <p className="text-3xl font-bold text-blue-400">{result} <span className="text-xl">mg/L</span></p>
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