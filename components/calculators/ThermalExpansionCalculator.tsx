import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { initialLength: '', coefficient: '', tempChange: '' };
const initialErrors = { initialLength: '', coefficient: '', tempChange: '' };

export const ThermalExpansionCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && isNaN(numValue)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a valid number.' }));
        } else if (id !== 'tempChange' && numValue <= 0) {
            setErrors(prev => ({ ...prev, [id]: 'Must be positive.' }));
        }
        else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e !== '');
    const hasAllInputs = Object.values(inputs).every(v => (v as string).trim() !== '');

    const result = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;

        const L0 = parseFloat(inputs.initialLength);
        const alpha = parseFloat(inputs.coefficient) * 1e-6; // from x10^-6 /°C to /°C
        const deltaT = parseFloat(inputs.tempChange);
        
        const deltaL = alpha * L0 * deltaT;
        const finalL = L0 + deltaL;

        return {
            deltaL: (deltaL * 1000).toFixed(4), // in mm
            finalL: finalL.toFixed(4) // in m
        };
    }, [inputs, hasErrors, hasAllInputs]);

    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${
            errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-teal-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="initialLength" className="block text-sm font-medium text-gray-400 mb-1">Initial Length (L₀) in meters</label>
                <input type="number" id="initialLength" value={inputs.initialLength} onChange={handleInputChange} className={inputClass('initialLength')} />
                {errors.initialLength && <p className="text-red-400 text-sm mt-1">{errors.initialLength}</p>}
            </div>
             <div>
                <label htmlFor="coefficient" className="block text-sm font-medium text-gray-400 mb-1">Coefficient of Thermal Expansion (α) in x10⁻⁶ /°C</label>
                <input type="number" id="coefficient" value={inputs.coefficient} onChange={handleInputChange} className={inputClass('coefficient')} />
                {errors.coefficient && <p className="text-red-400 text-sm mt-1">{errors.coefficient}</p>}
            </div>
            <div>
                <label htmlFor="tempChange" className="block text-sm font-medium text-gray-400 mb-1">Change in Temperature (ΔT) in °C</label>
                <input type="number" id="tempChange" value={inputs.tempChange} onChange={handleInputChange} className={inputClass('tempChange')} />
                {errors.tempChange && <p className="text-red-400 text-sm mt-1">{errors.tempChange}</p>}
            </div>
            
            {result !== null && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-gray-400">Change in Length (ΔL)</p>
                            <p className="text-3xl font-bold text-teal-400">{result.deltaL} <span className="text-xl">mm</span></p>
                        </div>
                         <div>
                            <p className="text-gray-400">Final Length (L)</p>
                            <p className="text-3xl font-bold text-teal-400">{result.finalL} <span className="text-xl">m</span></p>
                        </div>
                    </div>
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