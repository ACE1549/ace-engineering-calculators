import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    rho: '1000', // Density (kg/m³) - water
    v: '',     // Velocity (m/s)
    D: '',     // Diameter (m)
    mu: '0.001'  // Dynamic Viscosity (Pa·s) - water
};

const initialErrors = {
    rho: '',
    v: '',
    D: '',
    mu: '',
};

const getFlowRegime = (re: number): { regime: string, color: string } => {
    if (re < 2300) return { regime: 'Laminar Flow', color: 'text-green-400' };
    if (re > 4000) return { regime: 'Turbulent Flow', color: 'text-red-400' };
    return { regime: 'Transitional Flow', color: 'text-yellow-400' };
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    unit: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, unit, value, error, onChange }) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-teal-500' : 'border-gray-600 focus:ring-teal-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} ({unit})</label>
            <input type="number" id={id} value={value} onChange={onChange} className={inputClass} />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const ReynoldsNumberCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.'}));
        } else {
            setErrors(prev => ({ ...prev, [id]: ''}));
        }
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const rho = parseFloat(inputs.rho);
        const v = parseFloat(inputs.v);
        const D = parseFloat(inputs.D);
        const mu = parseFloat(inputs.mu);

        if ([rho, v, D, mu].some(val => isNaN(val) || val <= 0)) {
            return null;
        }

        const reynoldsNumber = (rho * v * D) / mu;
        const flowInfo = getFlowRegime(reynoldsNumber);

        return {
            value: reynoldsNumber.toPrecision(5),
            ...flowInfo
        };
    }, [inputs, hasErrors]);

    return (
        <div className="space-y-4">
            <InputField id="rho" label="Fluid Density (ρ)" unit="kg/m³" value={inputs.rho} error={errors.rho} onChange={handleInputChange} />
            <InputField id="v" label="Flow Velocity (v)" unit="m/s" value={inputs.v} error={errors.v} onChange={handleInputChange} />
            <InputField id="D" label="Pipe Diameter (D)" unit="m" value={inputs.D} error={errors.D} onChange={handleInputChange} />
            <InputField id="mu" label="Dynamic Viscosity (μ)" unit="Pa·s" value={inputs.mu} error={errors.mu} onChange={handleInputChange} />

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Reynolds Number (Re)</p>
                    <p className="text-4xl font-bold text-teal-400">{result.value}</p>
                    <p className={`text-xl font-semibold ${result.color}`}>{result.regime}</p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};