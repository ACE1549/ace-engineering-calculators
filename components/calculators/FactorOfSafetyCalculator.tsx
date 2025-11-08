import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'fos' | 'ultimate' | 'working';
type Inputs = { fos: string; ultimate: string; working: string };

const initialInputs: Inputs = { fos: '', ultimate: '', working: '' };
const initialErrors: Inputs = { fos: '', ultimate: '', working: '' };
const initialTarget: CalculationTarget = 'fos';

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

export const FactorOfSafetyCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.' }));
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

        const fos = parseFloat(inputs.fos);
        const ultimate = parseFloat(inputs.ultimate);
        const working = parseFloat(inputs.working);
        
        try {
            switch (target) {
                case 'fos':
                    if (ultimate > 0 && working > 0) {
                        return { value: (ultimate / working).toFixed(4), unit: ' (dimensionless)' };
                    }
                    break;
                case 'ultimate':
                    if (fos > 0 && working > 0) {
                        return { value: (fos * working).toFixed(4), unit: 'MPa' };
                    }
                    break;
                 case 'working':
                     if (fos > 0 && ultimate > 0) {
                        return { value: (ultimate / fos).toFixed(4), unit: 'MPa' };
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
                    <option value="fos">Factor of Safety (FOS)</option>
                    <option value="ultimate">Ultimate Stress</option>
                    <option value="working">Working Stress</option>
                </select>
            </div>

            <InputField id="ultimate" label="Ultimate Stress" unit="MPa" value={inputs.ultimate} error={errors.ultimate} onChange={handleInputChange} disabled={target === 'ultimate'} />
            <InputField id="working" label="Working / Allowable Stress" unit="MPa" value={inputs.working} error={errors.working} onChange={handleInputChange} disabled={target === 'working'} />
            <InputField id="fos" label="Factor of Safety" unit="dimensionless" value={inputs.fos} error={errors.fos} onChange={handleInputChange} disabled={target === 'fos'} />
            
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