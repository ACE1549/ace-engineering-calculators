import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'power' | 'voltage' | 'current';
type Inputs = { power: string; voltage: string; current: string };

const initialInputs: Inputs = { power: '', voltage: '', current: '' };
const initialTarget: CalculationTarget = 'power';

export const PowerCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialInputs);
    const previousResultValueRef = useRef<string | undefined>(undefined);

    const validate = (currentInputs: Inputs, currentTarget: CalculationTarget) => {
        const newErrors: Inputs = { power: '', voltage: '', current: '' };
        for (const key in currentInputs) {
            const id = key as keyof Inputs;
            const value = currentInputs[id];
            if (value.trim() === '') continue;

            const numValue = Number(value);
            if (Number.isNaN(numValue)) {
                newErrors[id] = 'Invalid number';
            } else if (numValue < 0) {
                newErrors[id] = 'Must be a non-negative number';
            } else if (numValue === 0) {
                if (id === 'current' && currentTarget === 'voltage') newErrors.current = 'Cannot be zero for this calculation.';
                if (id === 'voltage' && currentTarget === 'current') newErrors.voltage = 'Cannot be zero for this calculation.';
            }
        }
        return newErrors;
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        const newInputs = { ...inputs, [id]: value };
        setInputs(newInputs);
        setErrors(validate(newInputs, target));
    };

    useEffect(() => {
        setErrors(validate(inputs, target));
    }, [target]);

    const handleTargetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setTarget(e.target.value as CalculationTarget);
    }

    const handleReset = () => {
        triggerHapticFeedback(40);
        setTarget(initialTarget);
        setInputs(initialInputs);
        setErrors(initialInputs);
    };
    
    const hasErrors = Object.values(errors).some(e => e);
    
    const result = useMemo(() => {
        const P = parseFloat(inputs.power);
        const V = parseFloat(inputs.voltage);
        const I = parseFloat(inputs.current);

        if (hasErrors) return null;

        switch (target) {
            case 'power':
                if (!isNaN(V) && !isNaN(I)) return { value: (V * I).toFixed(4), unit: 'W' };
                break;
            case 'voltage':
                if (!isNaN(P) && !isNaN(I) && I !== 0) return { value: (P / I).toFixed(4), unit: 'V' };
                break;
            case 'current':
                if (!isNaN(P) && !isNaN(V) && V !== 0) return { value: (P / V).toFixed(4), unit: 'A' };
                break;
        }
        return null;
    }, [target, inputs, hasErrors]);

    useEffect(() => {
        if (result?.value && result.value !== previousResultValueRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultValueRef.current = result?.value;
    }, [result]);

    const inputClass = (field: keyof Inputs) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 disabled:bg-gray-800 disabled:cursor-not-allowed ${
            errors[field]
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-600 focus:ring-amber-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={handleTargetChange} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-amber-500">
                    <option value="power">Power (P)</option>
                    <option value="voltage">Voltage (V)</option>
                    <option value="current">Current (I)</option>
                </select>
            </div>

            <div>
                <label htmlFor="power" className="block text-sm font-medium text-gray-400 mb-1">Power (W)</label>
                <input type="number" id="power" value={inputs.power} onChange={handleInputChange} disabled={target === 'power'} className={inputClass('power')} placeholder="Watts" min="0" />
                {errors.power && <p className="text-red-400 text-sm mt-1">{errors.power}</p>}
            </div>

            <div>
                <label htmlFor="voltage" className="block text-sm font-medium text-gray-400 mb-1">Voltage (V)</label>
                <input type="number" id="voltage" value={inputs.voltage} onChange={handleInputChange} disabled={target === 'voltage'} className={inputClass('voltage')} placeholder="Volts" min="0" />
                {errors.voltage && <p className="text-red-400 text-sm mt-1">{errors.voltage}</p>}
            </div>

            <div>
                <label htmlFor="current" className="block text-sm font-medium text-gray-400 mb-1">Current (A)</label>
                <input type="number" id="current" value={inputs.current} onChange={handleInputChange} disabled={target === 'current'} className={inputClass('current')} placeholder="Amperes" min="0" />
                {errors.current && <p className="text-red-400 text-sm mt-1">{errors.current}</p>}
            </div>
            
            {result && (
                <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400">Result</p>
                        <p className="text-3xl font-bold text-amber-400">{result.value} <span className="text-xl">{result.unit}</span></p>
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-amber-700 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};