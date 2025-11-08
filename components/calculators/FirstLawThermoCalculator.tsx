import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'Q' | 'DeltaU' | 'W';
type Inputs = { Q: string; DeltaU: string; W: string };

const initialInputs: Inputs = { Q: '', DeltaU: '', W: '' };
const initialErrors: Inputs = { Q: '', DeltaU: '', W: '' };
const initialTarget: CalculationTarget = 'Q';

const InputField: React.FC<{
    id: keyof Inputs;
    label: string;
    unit: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
}> = ({id, label, unit, value, error, onChange, disabled}) => (
     <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} ({unit})</label>
        <input type="number" id={id} value={value} onChange={onChange} disabled={disabled} className={`w-full bg-gray-700 border rounded-md p-2 text-white disabled:bg-gray-800 focus:ring-2 focus:ring-teal-500 ${error ? 'border-red-500' : 'border-gray-600'}`} />
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const FirstLawThermoCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialErrors);
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        if (value.trim() !== '' && Number.isNaN(Number(value))) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a valid number.'}));
        } else {
            setErrors(prev => ({ ...prev, [id]: ''}));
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
        const Q = parseFloat(inputs.Q);
        const DeltaU = parseFloat(inputs.DeltaU);
        const W = parseFloat(inputs.W);
        
        try {
            switch (target) {
                case 'Q':
                    if (!isNaN(DeltaU) && !isNaN(W)) return { value: (DeltaU + W).toFixed(4), unit: 'Joules' };
                    break;
                case 'DeltaU':
                    if (!isNaN(Q) && !isNaN(W)) return { value: (Q - W).toFixed(4), unit: 'Joules' };
                    break;
                 case 'W':
                     if (!isNaN(Q) && !isNaN(DeltaU)) return { value: (Q - DeltaU).toFixed(4), unit: 'Joules' };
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
                    <option value="Q">Heat Added (Q)</option>
                    <option value="DeltaU">Change in Internal Energy (ΔU)</option>
                    <option value="W">Work Done by System (W)</option>
                </select>
            </div>

            <InputField id="Q" label="Heat Added to System" unit="Joules" value={inputs.Q} error={errors.Q} onChange={handleInputChange} disabled={target === 'Q'} />
            <InputField id="DeltaU" label="Change in Internal Energy" unit="Joules" value={inputs.DeltaU} error={errors.DeltaU} onChange={handleInputChange} disabled={target === 'DeltaU'} />
            <InputField id="W" label="Work Done by System" unit="Joules" value={inputs.W} error={errors.W} onChange={handleInputChange} disabled={target === 'W'} />
            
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