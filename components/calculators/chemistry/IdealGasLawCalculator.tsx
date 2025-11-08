import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';


type CalculationTarget = 'P' | 'V' | 'n' | 'T';
type Inputs = { P: string; V: string; n: string; T: string };

const initialInputs: Inputs = { P: '', V: '', n: '', T: '' };
const initialErrors: Partial<Inputs> = {};
const initialTarget: CalculationTarget = 'P';
const R = 8.314; // Ideal gas constant in J/(mol·K)

const InputField: React.FC<{
    id: keyof Inputs;
    label: string;
    unit: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
}> = ({id, label, unit, value, error, onChange, disabled}) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white disabled:bg-gray-800 focus:ring-2 ${error ? 'border-red-500 focus:ring-violet-500' : 'border-gray-600 focus:ring-violet-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} ({unit})</label>
            <input type="number" id={id} value={value} onChange={onChange} disabled={disabled} className={inputClass} />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const IdealGasLawCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Partial<Inputs>>(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: undefined }));
        }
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

        const P = parseFloat(inputs.P); // Pascals
        const V = parseFloat(inputs.V); // m³
        const n = parseFloat(inputs.n); // moles
        const T = parseFloat(inputs.T); // Kelvin
        
        try {
            switch (target) {
                case 'P':
                    if (n > 0 && T > 0 && V > 0) return { value: ((n * R * T) / V).toFixed(4), unit: 'Pa' };
                    break;
                case 'V':
                    if (n > 0 && T > 0 && P > 0) return { value: ((n * R * T) / P).toFixed(4), unit: 'm³' };
                    break;
                case 'n':
                    if (P > 0 && V > 0 && T > 0) return { value: ((P * V) / (R * T)).toFixed(4), unit: 'mol' };
                    break;
                case 'T':
                     if (P > 0 && V > 0 && n > 0) return { value: ((P * V) / (n * R)).toFixed(4), unit: 'K' };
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
                    <option value="P">Pressure (P)</option>
                    <option value="V">Volume (V)</option>
                    <option value="n">Moles (n)</option>
                    <option value="T">Temperature (T)</option>
                </select>
            </div>
            
            <InputField id="P" label="Pressure" unit="Pascals (Pa)" value={inputs.P} error={errors.P} onChange={handleInputChange} disabled={target === 'P'} />
            <InputField id="V" label="Volume" unit="m³" value={inputs.V} error={errors.V} onChange={handleInputChange} disabled={target === 'V'} />
            <InputField id="n" label="Amount of Substance" unit="moles (mol)" value={inputs.n} error={errors.n} onChange={handleInputChange} disabled={target === 'n'} />
            <InputField id="T" label="Absolute Temperature" unit="Kelvin (K)" value={inputs.T} error={errors.T} onChange={handleInputChange} disabled={target === 'T'} />
            
            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Result</p>
                    <p className="text-3xl font-bold text-violet-400">{result.value} <span className="text-xl">{result.unit}</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-violet-700 hover:bg-violet-600 text-white font-semibold py-2 px-4 rounded-lg">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};