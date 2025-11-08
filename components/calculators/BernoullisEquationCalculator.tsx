import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'P1' | 'v1' | 'h1' | 'P2' | 'v2' | 'h2';
type Inputs = { P1: string; v1: string; h1: string; P2: string; v2: string; h2: string; rho: string };

const initialInputs: Inputs = { P1: '', v1: '', h1: '', P2: '', v2: '', h2: '', rho: '1000' };
const initialErrors: Partial<Inputs> = {};
const initialTarget: CalculationTarget = 'P2';
const g = 9.81; // Gravity

const InputField: React.FC<{
    id: keyof Inputs;
    label: string;
    unit: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
    error?: string;
}> = ({id, label, unit, value, onChange, disabled, error}) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white disabled:bg-gray-800 ${error ? 'border-red-500' : 'border-gray-600'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} ({unit})</label>
            <input type="number" id={id} value={value} onChange={onChange} disabled={disabled} className={inputClass} />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const BernoullisEquationCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Partial<Inputs>>(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && isNaN(numValue)) {
            error = 'Invalid number';
        } else if (id === 'rho' && numValue <= 0) {
            error = 'Density must be positive.';
        } else if ((id === 'v1' || id === 'v2') && numValue < 0) {
            error = 'Velocity cannot be negative.';
        }
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setTarget(initialTarget);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const P1 = parseFloat(inputs.P1);
        const v1 = parseFloat(inputs.v1);
        const h1 = parseFloat(inputs.h1);
        const P2 = parseFloat(inputs.P2);
        const v2 = parseFloat(inputs.v2);
        const h2 = parseFloat(inputs.h2);
        const rho = parseFloat(inputs.rho);

        if (isNaN(rho) || rho <= 0) return null;

        const allInputsValid = (vars: number[]) => vars.every(v => !isNaN(v));

        try {
            switch (target) {
                case 'P2':
                    if (allInputsValid([P1, v1, h1, v2, h2])) {
                        const val = P1 + 0.5 * rho * (v1**2 - v2**2) + rho * g * (h1 - h2);
                        return { value: val.toFixed(4), unit: 'Pa' };
                    }
                    break;
                case 'v2':
                     if (allInputsValid([P1, v1, h1, P2, h2])) {
                        const val_squared = v1**2 + 2/rho * (P1 - P2) + 2 * g * (h1 - h2);
                        if (val_squared < 0) return { value: 'Invalid (sqrt of negative)', unit:'' };
                        return { value: Math.sqrt(val_squared).toFixed(4), unit: 'm/s' };
                    }
                    break;
                 case 'h2':
                     if (allInputsValid([P1, v1, h1, P2, v2])) {
                        const val = h1 + (P1 - P2)/(rho * g) + (v1**2 - v2**2)/(2 * g);
                        return { value: val.toFixed(4), unit: 'm' };
                    }
                    break;
                // Symmetrical cases for point 1
                case 'P1':
                     if (allInputsValid([P2, v2, h2, v1, h1])) {
                        const val = P2 + 0.5 * rho * (v2**2 - v1**2) + rho * g * (h2 - h1);
                        return { value: val.toFixed(4), unit: 'Pa' };
                    }
                    break;
                case 'v1':
                     if (allInputsValid([P2, v2, h2, P1, h1])) {
                        const val_squared = v2**2 + 2/rho * (P2 - P1) + 2 * g * (h2 - h1);
                        if (val_squared < 0) return { value: 'Invalid (sqrt of negative)', unit:'' };
                        return { value: Math.sqrt(val_squared).toFixed(4), unit: 'm/s' };
                    }
                    break;
                 case 'h1':
                     if (allInputsValid([P2, v2, h2, P1, v1])) {
                        const val = h2 + (P2 - P1)/(rho * g) + (v2**2 - v1**2)/(2 * g);
                        return { value: val.toFixed(4), unit: 'm' };
                    }
                    break;
            }
        } catch { return null; }
        return null;
    }, [target, inputs, hasErrors]);
    
    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={e => setTarget(e.target.value as CalculationTarget)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white">
                    <option value="P2">Pressure at Point 2 (P₂)</option>
                    <option value="v2">Velocity at Point 2 (v₂)</option>
                    <option value="h2">Height at Point 2 (h₂)</option>
                    <option value="P1">Pressure at Point 1 (P₁)</option>
                    <option value="v1">Velocity at Point 1 (v₁)</option>
                    <option value="h1">Height at Point 1 (h₁)</option>
                </select>
            </div>
            
            <InputField id="rho" label="Fluid Density (ρ)" unit="kg/m³" value={inputs.rho} onChange={handleInputChange} disabled={false} error={errors.rho} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 p-3 bg-gray-800 rounded-lg">
                    <h3 className="font-semibold text-center text-gray-300">Point 1</h3>
                    <InputField id="P1" label="Pressure (P₁)" unit="Pa" value={inputs.P1} onChange={handleInputChange} disabled={target === 'P1'} error={errors.P1} />
                    <InputField id="v1" label="Velocity (v₁)" unit="m/s" value={inputs.v1} onChange={handleInputChange} disabled={target === 'v1'} error={errors.v1} />
                    <InputField id="h1" label="Height (h₁)" unit="m" value={inputs.h1} onChange={handleInputChange} disabled={target === 'h1'} error={errors.h1} />
                </div>
                <div className="space-y-2 p-3 bg-gray-800 rounded-lg">
                    <h3 className="font-semibold text-center text-gray-300">Point 2</h3>
                    <InputField id="P2" label="Pressure (P₂)" unit="Pa" value={inputs.P2} onChange={handleInputChange} disabled={target === 'P2'} error={errors.P2} />
                    <InputField id="v2" label="Velocity (v₂)" unit="m/s" value={inputs.v2} onChange={handleInputChange} disabled={target === 'v2'} error={errors.v2} />
                    <InputField id="h2" label="Height (h₂)" unit="m" value={inputs.h2} onChange={handleInputChange} disabled={target === 'h2'} error={errors.h2} />
                </div>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Result</p>
                    <p className="text-3xl font-bold text-teal-400">{result.value} <span className="text-xl">{result.unit}</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};