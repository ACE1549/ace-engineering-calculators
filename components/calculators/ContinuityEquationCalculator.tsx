import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalculationTarget = 'A1' | 'V1' | 'A2' | 'V2';
type Inputs = { A1: string; V1: string; A2: string; V2: string };

const initialInputs: Inputs = { A1: '', V1: '', A2: '', V2: '' };
const initialTarget: CalculationTarget = 'V2';

export const ContinuityEquationCalculator: React.FC = () => {
    const [target, setTarget] = useState<CalculationTarget>(initialTarget);
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialInputs);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        if (value.trim() !== '' && (isNaN(parseFloat(value)) || parseFloat(value) <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setTarget(initialTarget);
        setInputs(initialInputs);
        setErrors(initialInputs);
    };

    const result = useMemo(() => {
        const A1 = parseFloat(inputs.A1);
        const V1 = parseFloat(inputs.V1);
        const A2 = parseFloat(inputs.A2);
        const V2 = parseFloat(inputs.V2);

        const hasErrors = Object.values(errors).some(e => e !== '');
        if (hasErrors) return null;
        
        try {
            switch (target) {
                case 'V2':
                    if (!isNaN(A1) && !isNaN(V1) && !isNaN(A2) && A2 > 0) return { value: (A1 * V1 / A2).toFixed(4), unit: 'm/s' };
                    break;
                case 'A2':
                    if (!isNaN(A1) && !isNaN(V1) && !isNaN(V2) && V2 > 0) return { value: (A1 * V1 / V2).toFixed(4), unit: 'm²' };
                    break;
                case 'V1':
                    if (!isNaN(A2) && !isNaN(V2) && !isNaN(A1) && A1 > 0) return { value: (A2 * V2 / A1).toFixed(4), unit: 'm/s' };
                    break;
                case 'A1':
                    if (!isNaN(A2) && !isNaN(V2) && !isNaN(V1) && V1 > 0) return { value: (A2 * V2 / V1).toFixed(4), unit: 'm²' };
                    break;
            }
        } catch { return null; }
        return null;
    }, [target, inputs, errors]);
    
    const inputClass = (field: keyof Inputs) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 disabled:bg-gray-800 disabled:cursor-not-allowed ${
            errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-teal-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={e => setTarget(e.target.value as CalculationTarget)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-teal-500">
                    <option value="V2">Velocity at point 2 (V₂)</option>
                    <option value="A2">Area at point 2 (A₂)</option>
                    <option value="V1">Velocity at point 1 (V₁)</option>
                    <option value="A1">Area at point 1 (A₁)</option>
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="A1" className="block text-sm font-medium text-gray-400 mb-1">Area at point 1 (A₁) m²</label>
                    <input type="number" id="A1" value={inputs.A1} onChange={handleInputChange} disabled={target === 'A1'} className={inputClass('A1')} />
                    {errors.A1 && <p className="text-red-400 text-sm mt-1">{errors.A1}</p>}
                </div>
                 <div>
                    <label htmlFor="V1" className="block text-sm font-medium text-gray-400 mb-1">Velocity at point 1 (V₁) m/s</label>
                    <input type="number" id="V1" value={inputs.V1} onChange={handleInputChange} disabled={target === 'V1'} className={inputClass('V1')} />
                    {errors.V1 && <p className="text-red-400 text-sm mt-1">{errors.V1}</p>}
                </div>
                 <div>
                    <label htmlFor="A2" className="block text-sm font-medium text-gray-400 mb-1">Area at point 2 (A₂) m²</label>
                    <input type="number" id="A2" value={inputs.A2} onChange={handleInputChange} disabled={target === 'A2'} className={inputClass('A2')} />
                    {errors.A2 && <p className="text-red-400 text-sm mt-1">{errors.A2}</p>}
                </div>
                 <div>
                    <label htmlFor="V2" className="block text-sm font-medium text-gray-400 mb-1">Velocity at point 2 (V₂) m/s</label>
                    <input type="number" id="V2" value={inputs.V2} onChange={handleInputChange} disabled={target === 'V2'} className={inputClass('V2')} />
                    {errors.V2 && <p className="text-red-400 text-sm mt-1">{errors.V2}</p>}
                </div>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Result</p>
                    <p className="text-3xl font-bold text-teal-400">{result.value} <span className="text-xl">{result.unit}</span></p>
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
