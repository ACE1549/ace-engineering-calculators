import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'P' | 'N' | 'T';
type Inputs = { P: string; N: string; T: string };

const initialInputs: Inputs = { P: '', N: '', T: '' };
const initialErrors: Inputs = { P: '', N: '', T: '' };
const initialTarget: CalculationTarget = 'P';

const InputField: React.FC<{
    id: keyof Inputs;
    label: string;
    unit: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
}> = ({id, label, unit, value, error, onChange, disabled}) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white disabled:bg-gray-800 focus:ring-2 ${error ? 'border-red-500 focus:ring-teal-500' : 'border-gray-600 focus:ring-teal-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} ({unit})</label>
            <input type="number" id={id} value={value} onChange={onChange} disabled={disabled} className={inputClass} />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const PowerTransmissionCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue < 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Cannot be negative.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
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

        const P = parseFloat(inputs.P);
        const N = parseFloat(inputs.N);
        const T = parseFloat(inputs.T);
        
        try {
            switch (target) {
                case 'P':
                    if (!isNaN(N) && !isNaN(T) && N >= 0 && T >= 0) {
                        const val = (2 * Math.PI * N * T) / 60;
                        return { value: val.toFixed(4), unit: 'Watts' };
                    }
                    break;
                case 'N':
                    if (!isNaN(P) && !isNaN(T) && P >= 0 && T > 0) {
                        const val = (P * 60) / (2 * Math.PI * T);
                        return { value: val.toFixed(4), unit: 'RPM' };
                    }
                    break;
                 case 'T':
                     if (!isNaN(P) && !isNaN(N) && P >= 0 && N > 0) {
                        const val = (P * 60) / (2 * Math.PI * N);
                        return { value: val.toFixed(4), unit: 'N·m' };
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
                    <option value="P">Power (P)</option>
                    <option value="N">Rotational Speed (N)</option>
                    <option value="T">Torque (T)</option>
                </select>
            </div>

            <InputField id="P" label="Power" unit="Watts" value={inputs.P} error={errors.P} onChange={handleInputChange} disabled={target === 'P'} />
            <InputField id="N" label="Rotational Speed" unit="RPM" value={inputs.N} error={errors.N} onChange={handleInputChange} disabled={target === 'N'} />
            <InputField id="T" label="Torque" unit="N·m" value={inputs.T} error={errors.T} onChange={handleInputChange} disabled={target === 'T'} />
            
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