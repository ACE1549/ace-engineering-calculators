import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-cyan-300">{value} <span className="text-sm font-normal">{unit}</span></p>
    </div>
);

const initialInputs = { length: '1', gravity: '9.81' };
const initialErrors = { length: '', gravity: '' };

export const SimplePendulum: React.FC = () => {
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
        } else if (numValue <= 0) {
            setErrors(prev => ({...prev, [field]: 'Must be positive.'}));
        } else {
            setErrors(prev => ({...prev, [field]: ''}));
        }
    };

    const hasErrors = Object.values(errors).some(e => e);

    const calculations = useMemo(() => {
        if(hasErrors) return null;
        const L = parseFloat(inputs.length);
        const g = parseFloat(inputs.gravity);
        if (isNaN(L) || isNaN(g)) return null;
        
        const period = 2 * Math.PI * Math.sqrt(L / g);
        const frequency = 1 / period;
        
        return { period, frequency };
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
                <label className="block text-sm text-gray-400 mb-1">Pendulum Length (L) in meters</label>
                <input type="number" value={inputs.length} onChange={handleInputChange('length')} className={inputClass('length')} />
                 {errors.length && <p className="text-red-400 text-xs mt-1">{errors.length}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Gravitational Acceleration (g) in m/s²</label>
                <input type="number" value={inputs.gravity} onChange={handleInputChange('gravity')} className={inputClass('gravity')} />
                 {errors.gravity && <p className="text-red-400 text-xs mt-1">{errors.gravity}</p>}
            </div>
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                    <ResultDisplay label="Period (T)" value={calculations.period.toFixed(4)} unit="s" />
                    <ResultDisplay label="Frequency (f)" value={calculations.frequency.toFixed(4)} unit="Hz" />
                </div>
            )}
        </div>
    );
};