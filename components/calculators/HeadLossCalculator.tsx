import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    f: '', // Darcy Friction Factor
    L: '', // Pipe Length (m)
    D: '', // Pipe Diameter (m)
    v: ''  // Flow Velocity (m/s)
};
const initialErrors = {
    f: '',
    L: '',
    D: '',
    v: '',
};
const g = 9.81; // Gravity m/s²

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

export const HeadLossCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && isNaN(numValue)) {
            error = 'Invalid number.';
        } else if (id === 'D' && numValue <= 0) {
            error = 'Diameter must be positive.';
        } else if (numValue < 0) {
            error = 'Value cannot be negative.';
        }
        setErrors(prev => ({ ...prev, [id]: error }));
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const f = parseFloat(inputs.f);
        const L = parseFloat(inputs.L);
        const D = parseFloat(inputs.D);
        const v = parseFloat(inputs.v);

        if ([f, L, D, v].some(val => isNaN(val)) || D <= 0 || [f,L,v].some(val => val < 0)) {
            return null;
        }

        const headLoss = f * (L / D) * (v**2 / (2 * g));

        return { value: headLoss.toFixed(4) };
    }, [inputs, hasErrors]);
    

    return (
        <div className="space-y-4">
            <InputField id="f" label="Darcy Friction Factor (f)" unit="dimensionless" value={inputs.f} error={errors.f} onChange={handleInputChange} />
            <InputField id="L" label="Pipe Length (L)" unit="m" value={inputs.L} error={errors.L} onChange={handleInputChange} />
            <InputField id="D" label="Pipe Diameter (D)" unit="m" value={inputs.D} error={errors.D} onChange={handleInputChange} />
            <InputField id="v" label="Flow Velocity (v)" unit="m/s" value={inputs.v} error={errors.v} onChange={handleInputChange} />

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Head Loss (h_f)</p>
                    <p className="text-4xl font-bold text-teal-400">{result.value} <span className="text-2xl">m</span></p>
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