import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    k: '', // Thermal Conductivity (W/m·K)
    A: '', // Area (m²)
    T1: '', // Temperature 1 (K)
    T2: '', // Temperature 2 (K)
    L: '', // Thickness (m)
};

const initialErrors = {
    k: '',
    A: '',
    T1: '',
    T2: '',
    L: '',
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

export const HeatConductionCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && isNaN(numValue)) {
            error = 'Invalid number.';
        } else if (['k', 'A', 'L'].includes(id) && numValue <= 0) {
            error = 'Must be a positive number.';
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

        const k = parseFloat(inputs.k);
        const A = parseFloat(inputs.A);
        const T1 = parseFloat(inputs.T1);
        const T2 = parseFloat(inputs.T2);
        const L = parseFloat(inputs.L);

        if ([k, A, L].some(val => isNaN(val) || val <= 0) || isNaN(T1) || isNaN(T2)) {
            return null;
        }

        const heatTransfer = (k * A * (T1 - T2)) / L;
        return { value: heatTransfer.toFixed(4) };
    }, [inputs, hasErrors]);
    
    return (
        <div className="space-y-4">
            <InputField id="k" label="Thermal Conductivity (k)" unit="W/m·K" value={inputs.k} error={errors.k} onChange={handleInputChange} />
            <InputField id="A" label="Cross-sectional Area (A)" unit="m²" value={inputs.A} error={errors.A} onChange={handleInputChange} />
            <InputField id="T1" label="Temperature 1 (T₁)" unit="K" value={inputs.T1} error={errors.T1} onChange={handleInputChange} />
            <InputField id="T2" label="Temperature 2 (T₂)" unit="K" value={inputs.T2} error={errors.T2} onChange={handleInputChange} />
            <InputField id="L" label="Material Thickness (L)" unit="m" value={inputs.L} error={errors.L} onChange={handleInputChange} />

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Heat Transfer Rate (Q)</p>
                    <p className="text-4xl font-bold text-teal-400">{result.value} <span className="text-2xl">Watts</span></p>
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