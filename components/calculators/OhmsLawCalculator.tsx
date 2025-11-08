import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

type CalculationTarget = 'voltage' | 'current' | 'resistance';
type Inputs = { voltage: string; current: string; resistance: string };

const initialInputs: Inputs = { voltage: '', current: '', resistance: '' };
const initialTarget: CalculationTarget = 'voltage';

// --- Define units and conversion factors ---
const resistanceUnits = { ohms: 'Ω', kiloohms: 'kΩ', megaohms: 'MΩ' };
const toOhmsConversion: { [key: string]: number } = {
    ohms: 1,
    kiloohms: 1000,
    megaohms: 1_000_000,
};
const resistanceOptions = Object.entries(resistanceUnits).map(([value, label]) => ({ value, label }));
// --- End of unit definitions ---

export const OhmsLawCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialInputs);
    const [resistanceUnit, setResistanceUnit] = useState('ohms');
    const previousResultValueRef = useRef<string | undefined>(undefined);

    const validate = (currentInputs: Inputs, currentTarget: CalculationTarget) => {
        const newErrors: Inputs = { voltage: '', current: '', resistance: '' };
        for (const key in currentInputs) {
            const id = key as keyof Inputs;
            const value = currentInputs[id];
            if (value.trim() === '') continue;

            const numValue = Number(value);
            if (Number.isNaN(numValue)) {
                newErrors[id] = 'Invalid number';
            } else if (numValue < 0) {
                newErrors[id] = 'Value cannot be negative.';
            } else if (numValue === 0) {
                if (id === 'current' && currentTarget === 'resistance') newErrors.current = 'Cannot be zero for this calculation.';
                if (id === 'resistance' && currentTarget === 'current') newErrors.resistance = 'Cannot be zero for this calculation.';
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
        setResistanceUnit('ohms');
    };
    
    const hasErrors = Object.values(errors).some(e => e !== '');

    const result = useMemo(() => {
        const V = parseFloat(inputs.voltage);
        const I = parseFloat(inputs.current);
        const R_input = parseFloat(inputs.resistance);
        const R = R_input * toOhmsConversion[resistanceUnit];


        if (hasErrors) return null;

        switch (target) {
            case 'voltage':
                if (!isNaN(I) && !isNaN(R)) return { value: (I * R).toFixed(4), unit: 'V' };
                break;
            case 'current':
                if (!isNaN(V) && !isNaN(R) && R !== 0) return { value: (V / R).toFixed(4), unit: 'A' };
                break;
            case 'resistance':
                if (!isNaN(V) && !isNaN(I) && I !== 0) return { value: (V / I).toFixed(4), unit: 'Ω' };
                break;
        }
        return null;
    }, [target, inputs, hasErrors, resistanceUnit]);

    useEffect(() => {
        if (result?.value && result.value !== previousResultValueRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultValueRef.current = result?.value;
    }, [result]);

    const inputClass = (field: keyof Inputs) =>
        `w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:cursor-not-allowed ${
            errors[field]
                ? 'border-red-500 focus:ring-red-500'
                : 'border-gray-300 dark:border-gray-600 focus:ring-amber-500'
        }`;
        
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={handleTargetChange} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500">
                    <option value="voltage">Voltage (V)</option>
                    <option value="current">Current (I)</option>
                    <option value="resistance">Resistance (R)</option>
                </select>
            </div>

            <div>
                <label htmlFor="voltage" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Voltage (V)</label>
                <input type="number" id="voltage" value={inputs.voltage} onChange={handleInputChange} disabled={target === 'voltage'} className={inputClass('voltage')} placeholder="Volts" min="0" />
                {errors.voltage && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.voltage}</p>}
            </div>

            <div>
                <label htmlFor="current" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Current (A)</label>
                <input type="number" id="current" value={inputs.current} onChange={handleInputChange} disabled={target === 'current'} className={inputClass('current')} placeholder="Amperes" min="0" />
                {errors.current && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.current}</p>}
            </div>

            <div>
                <label htmlFor="resistance" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Resistance</label>
                <div className="flex items-center space-x-2">
                    <input
                        type="number"
                        id="resistance"
                        value={inputs.resistance}
                        onChange={handleInputChange}
                        disabled={target === 'resistance'}
                        className={`flex-grow bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:cursor-not-allowed ${errors.resistance ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-amber-500'}`}
                        placeholder="e.g., 100"
                        min="0"
                    />
                    <SegmentedControl 
                        options={resistanceOptions} 
                        value={resistanceUnit} 
                        onChange={(val) => {
                            triggerHapticFeedback(30);
                            setResistanceUnit(val);
                        }}
                        colorClass="bg-amber-500 dark:bg-amber-600"
                        disabled={target === 'resistance'}
                    />
                </div>
                {errors.resistance && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.resistance}</p>}
            </div>
            
            {result && (
                <>
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-600 dark:text-gray-400">Result</p>
                        <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{result.value} <span className="text-xl">{result.unit}</span></p>
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-500 dark:bg-amber-700 dark:hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};