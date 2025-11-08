import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

const g = 9.81;

const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-cyan-300">{value} <span className="text-sm font-normal">{unit}</span></p>
    </div>
);

const initialInputs = { mass: '10', angle: '30', friction: '0.1' };
const initialErrors = { mass: '', angle: '', friction: '' };

export const MotionOnInclinedPlane: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (field: keyof typeof initialInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setInputs(prev => ({ ...prev, [field]: value }));
        
        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, [field]: '' }));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue)) {
            setErrors(prev => ({...prev, [field]: 'Invalid number'}));
        } else if (field === 'mass' && numValue <= 0) {
            setErrors(prev => ({...prev, [field]: 'Mass must be positive.'}));
        } else if ((field === 'angle' || field === 'friction') && numValue < 0) {
            setErrors(prev => ({...prev, [field]: 'Cannot be negative.'}));
        } else {
             setErrors(prev => ({...prev, [field]: ''}));
        }
    };

    const hasErrors = Object.values(errors).some(e => e);

    const calculations = useMemo(() => {
        if (hasErrors) return null;
        const m = parseFloat(inputs.mass);
        const theta = parseFloat(inputs.angle) * (Math.PI / 180); // convert to radians
        const mu = parseFloat(inputs.friction);

        if (isNaN(m) || isNaN(theta) || isNaN(mu)) return null;

        const Fg = m * g;
        const Fn = Fg * Math.cos(theta);
        const Ff = mu * Fn;
        const Fp = Fg * Math.sin(theta);
        const Fnet = Fp - Ff;
        const a = Fnet > 0 ? Fnet / m : 0; // Acceleration can't be negative if friction holds it
        
        return { Fg, Fn, Ff, Fp, Fnet, a };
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
                <label className="block text-sm text-gray-400 mb-1">Angle of Inclination (θ) in degrees</label>
                <input type="number" value={inputs.angle} onChange={handleInputChange('angle')} className={inputClass('angle')} />
                 {errors.angle && <p className="text-red-400 text-xs mt-1">{errors.angle}</p>}
            </div>
            <div>
                <label className="block text-sm text-gray-400 mb-1">Coefficient of Kinetic Friction (μk)</label>
                <input type="number" value={inputs.friction} onChange={handleInputChange('friction')} className={inputClass('friction')} />
                 {errors.friction && <p className="text-red-400 text-xs mt-1">{errors.friction}</p>}
            </div>
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                    <ResultDisplay label="Gravitational Force (Fg)" value={calculations.Fg.toFixed(3)} unit="N" />
                    <ResultDisplay label="Parallel Force (Fp)" value={calculations.Fp.toFixed(3)} unit="N" />
                    <ResultDisplay label="Normal Force (Fn)" value={calculations.Fn.toFixed(3)} unit="N" />
                    <ResultDisplay label="Frictional Force (Ff)" value={calculations.Ff.toFixed(3)} unit="N" />
                    <div className="pt-2 mt-2 border-t-2 border-cyan-500">
                        <ResultDisplay label="Net Force (Fnet)" value={calculations.Fnet.toFixed(3)} unit="N" />
                        <ResultDisplay label="Acceleration (a)" value={calculations.a.toFixed(3)} unit="m/s²" />
                    </div>
                </div>
            )}
        </div>
    );
};