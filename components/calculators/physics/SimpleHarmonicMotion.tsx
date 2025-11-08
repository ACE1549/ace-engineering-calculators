import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-cyan-300">{value} <span className="text-sm font-normal">{unit}</span></p>
    </div>
);

const initialInputs = { mass: '2', springConstant: '8', amplitude: '0.5' };
const initialErrors = { mass: '', springConstant: '', amplitude: '' };

export const SimpleHarmonicMotion: React.FC = () => {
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
        } else if (field === 'amplitude' && numValue < 0) {
            setErrors(prev => ({...prev, [field]: 'Cannot be negative.'}));
        } else if (field !== 'amplitude' && numValue <= 0) {
            setErrors(prev => ({...prev, [field]: 'Must be positive.'}));
        } else {
            setErrors(prev => ({...prev, [field]: ''}));
        }
    };

    const hasErrors = Object.values(errors).some(e => e);

    const calculations = useMemo(() => {
        if (hasErrors) return null;
        const m = parseFloat(inputs.mass);
        const k = parseFloat(inputs.springConstant);
        const A = parseFloat(inputs.amplitude);
        if (isNaN(m) || isNaN(k) || isNaN(A)) return null;
        
        const angularFrequency = Math.sqrt(k / m);
        const period = 2 * Math.PI / angularFrequency;
        const frequency = 1 / period;
        const maxVelocity = A * angularFrequency;
        const maxAcceleration = A * angularFrequency ** 2;
        
        return { angularFrequency, period, frequency, maxVelocity, maxAcceleration };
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
                <label className="block text-sm text-gray-400 mb-1">Mass (m) in kg</label>
                <input type="number" value={inputs.mass} onChange={handleInputChange('mass')} className={inputClass('mass')} />
                {errors.mass && <p className="text-red-400 text-xs mt-1">{errors.mass}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Spring Constant (k) in N/m</label>
                <input type="number" value={inputs.springConstant} onChange={handleInputChange('springConstant')} className={inputClass('springConstant')} />
                {errors.springConstant && <p className="text-red-400 text-xs mt-1">{errors.springConstant}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Amplitude (A) in m</label>
                <input type="number" value={inputs.amplitude} onChange={handleInputChange('amplitude')} className={inputClass('amplitude')} />
                {errors.amplitude && <p className="text-red-400 text-xs mt-1">{errors.amplitude}</p>}
            </div>
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                    <ResultDisplay label="Angular Frequency (ω)" value={calculations.angularFrequency.toFixed(3)} unit="rad/s" />
                    <ResultDisplay label="Period (T)" value={calculations.period.toFixed(3)} unit="s" />
                    <ResultDisplay label="Frequency (f)" value={calculations.frequency.toFixed(3)} unit="Hz" />
                    <ResultDisplay label="Max Velocity (v_max)" value={calculations.maxVelocity.toFixed(3)} unit="m/s" />
                    <ResultDisplay label="Max Acceleration (a_max)" value={calculations.maxAcceleration.toFixed(3)} unit="m/s²" />
                </div>
            )}
        </div>
    );
};