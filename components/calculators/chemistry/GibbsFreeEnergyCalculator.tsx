import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-violet-300">{value} <span className="text-sm font-normal">{unit}</span></p>
    </div>
);

const initialInputs = { deltaH: '', deltaS: '', temp: '298' };
const initialErrors = { deltaH: '', deltaS: '', temp: '' };

export const GibbsFreeEnergyCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

     const handleInputChange = (field: keyof typeof initialInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setInputs(prev => ({...prev, [field]: value}));

        if (value.trim() === '') {
            setErrors(prev => ({...prev, [field]: ''}));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue)) {
            setErrors(prev => ({...prev, [field]: 'Invalid number'}));
        } else if (field === 'temp' && numValue < 0) {
            setErrors(prev => ({...prev, [field]: 'Temp (K) cannot be negative.'}));
        } else {
            setErrors(prev => ({...prev, [field]: ''}));
        }
    };

    const hasErrors = Object.values(errors).some(e => e);

    const calculations = useMemo(() => {
        if(hasErrors) return null;
        const dH = parseFloat(inputs.deltaH); // kJ/mol
        const dS = parseFloat(inputs.deltaS) / 1000; // J/(mol·K) to kJ/(mol·K)
        const T = parseFloat(inputs.temp); // K
        if (isNaN(dH) || isNaN(dS) || isNaN(T)) return null;
        
        const deltaG = dH - T * dS;
        let spontaneity = '';
        if (deltaG < 0) spontaneity = 'Spontaneous';
        else if (deltaG > 0) spontaneity = 'Non-spontaneous';
        else spontaneity = 'At Equilibrium';
        
        return { deltaG, spontaneity };
    }, [inputs, hasErrors]);
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const inputClass = (field: keyof typeof initialErrors) => `w-full bg-gray-700 p-2 rounded ${errors[field] ? 'border border-red-500' : ''}`;

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm text-gray-400 mb-1">Enthalpy Change (ΔH) in kJ/mol</label>
                <input type="number" value={inputs.deltaH} onChange={handleInputChange('deltaH')} className={inputClass('deltaH')} />
                {errors.deltaH && <p className="text-red-400 text-xs mt-1">{errors.deltaH}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Entropy Change (ΔS) in J/(mol·K)</label>
                <input type="number" value={inputs.deltaS} onChange={handleInputChange('deltaS')} className={inputClass('deltaS')} />
                {errors.deltaS && <p className="text-red-400 text-xs mt-1">{errors.deltaS}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Temperature (T) in Kelvin (K)</label>
                <input type="number" value={inputs.temp} onChange={handleInputChange('temp')} className={inputClass('temp')} />
                {errors.temp && <p className="text-red-400 text-xs mt-1">{errors.temp}</p>}
            </div>
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                    <ResultDisplay label="Gibbs Free Energy (ΔG)" value={calculations.deltaG.toFixed(3)} unit="kJ/mol" />
                    <ResultDisplay label="Spontaneity" value={calculations.spontaneity} unit="" />
                </div>
            )}
        </div>
    );
};