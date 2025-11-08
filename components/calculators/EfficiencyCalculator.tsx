import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    output: '',
    input: '',
};

const initialErrors = {
    output: '',
    input: '',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, value, error, onChange }) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-teal-500' : 'border-gray-600 focus:ring-teal-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
            <input type="number" id={id} value={value} onChange={onChange} className={inputClass} min="0" />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const EfficiencyCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && isNaN(numValue)) {
            error = 'Invalid number.';
        } else if (id === 'input' && numValue <= 0) {
            error = 'Input must be positive.';
        } else if (id === 'output' && numValue < 0) {
            error = 'Output cannot be negative.';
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

        const output = parseFloat(inputs.output);
        const input = parseFloat(inputs.input);

        if (input > 0 && output >= 0) {
            const efficiency = (output / input) * 100;
            return { value: efficiency.toFixed(4) };
        }
        return null;
    }, [inputs, hasErrors]);

    return (
        <div className="space-y-4">
            <p className="text-xs text-center text-gray-500 bg-gray-800 p-2 rounded-md">Ensure both input and output are in the same units (e.g., Joules, Watts).</p>
            <InputField id="output" label="Useful Energy / Power Output" value={inputs.output} error={errors.output} onChange={handleInputChange} />
            <InputField id="input" label="Total Energy / Power Input" value={inputs.input} error={errors.input} onChange={handleInputChange} />

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Efficiency (η)</p>
                    <p className="text-5xl font-bold text-teal-400">{result.value}%</p>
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