
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    power: '400', // Watts
    area: '1.9',  // m^2
    irradiance: '1000', // W/m^2
};

const initialErrors = {
    power: '',
    area: '',
    irradiance: '',
};

export const SolarPanelCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));
        
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({...prev, [id]: 'Must be a positive number.'}));
        } else {
            setErrors(prev => ({...prev, [id]: ''}));
        }
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const efficiency = useMemo(() => {
        if (hasErrors) return null;
        const p = parseFloat(inputs.power);
        const a = parseFloat(inputs.area);
        const i = parseFloat(inputs.irradiance);
        if (p <= 0 || a <= 0 || i <= 0 || isNaN(p) || isNaN(a) || isNaN(i)) return null;
        
        return ((p / (a * i)) * 100).toFixed(4);
    }, [inputs, hasErrors]);

    const InputField: React.FC<{ id: keyof typeof initialInputs, label: string }> = ({ id, label }) => {
        const inputClass = `w-full bg-gray-700 p-2 rounded focus:ring-2 border ${errors[id] ? 'border-red-500 focus:ring-yellow-500' : 'border-gray-600 focus:ring-yellow-500'}`;
        return (
            <div>
                <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
                <input type="number" id={id} value={inputs[id]} onChange={handleInputChange} className={inputClass} />
                {errors[id] && <p className="text-red-400 text-sm mt-1">{errors[id]}</p>}
            </div>
        );
    };

    return (
        <div className="space-y-4">
            <InputField id="power" label="Panel Power Output (Watts)" />
            <InputField id="area" label="Panel Area (m²)" />
            <InputField id="irradiance" label="Solar Irradiance (W/m²)" />

            {efficiency && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Panel Efficiency</p>
                    <p className="text-5xl font-bold text-yellow-400">{efficiency}%</p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-yellow-700 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
