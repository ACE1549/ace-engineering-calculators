import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

// --- Define units and conversion factors ---
const massUnits = { kg: 'kg', g: 'g', lb: 'lb' };
const toKgConversion: { [key: string]: number } = {
    kg: 1,
    g: 0.001,
    lb: 0.453592,
};

const accelUnits = { ms2: 'm/s²', fts2: 'ft/s²' };
const toMs2Conversion: { [key: string]: number } = {
    ms2: 1,
    fts2: 0.3048,
};
// --- End of unit definitions ---

const initialInputs = { mass: '', acceleration: '' };
const initialErrors = { mass: '', acceleration: '' };

export const ForceCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    // --- Add state for units ---
    const [massUnit, setMassUnit] = useState('kg');
    const [accelerationUnit, setAccelerationUnit] = useState('ms2');
    // --- End of unit state ---

    const previousForceRef = useRef<string | null>(null);

    const handleInputChange = (field: 'mass' | 'acceleration') => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setInputs(prev => ({ ...prev, [field]: value }));

        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, [field]: '' }));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue)) {
            setErrors(prev => ({ ...prev, [field]: 'Please enter a valid number.'}));
        } else if (field === 'mass' && numValue <= 0) {
            setErrors(prev => ({...prev, [field]: 'Mass must be positive.'}));
        } else {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setMassUnit('kg');
        setAccelerationUnit('ms2');
    };

    const hasErrors = Object.values(errors).some(e => e);

    const force = useMemo(() => {
        if (hasErrors) return null;

        const mInput = parseFloat(inputs.mass);
        const aInput = parseFloat(inputs.acceleration);

        if (isNaN(mInput) || isNaN(aInput)) {
            return null;
        }

        const mInKg = mInput * toKgConversion[massUnit];
        const aInMs2 = aInput * toMs2Conversion[accelerationUnit];

        return (mInKg * aInMs2).toFixed(4);
    }, [inputs.mass, inputs.acceleration, massUnit, accelerationUnit, hasErrors]);

    useEffect(() => {
        if (force !== null && force !== previousForceRef.current) {
            triggerHapticFeedback(70);
        }
        previousForceRef.current = force;
    }, [force]);
    
    const massInputClass = `flex-grow bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-l-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 focus:z-10 relative ${errors.mass ? 'border-red-500 focus:ring-red-500' : 'focus:ring-cyan-500'}`;
    const accelInputClass = `flex-grow bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-l-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 focus:z-10 relative ${errors.acceleration ? 'border-red-500 focus:ring-red-500' : 'focus:ring-cyan-500'}`;
    const selectClass = "bg-gray-100 dark:bg-gray-700 border-t border-b border-r border-gray-300 dark:border-gray-600 rounded-r-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 h-11 -ml-px";


    return (
        <div className="space-y-4">
             <div className="text-center p-2 bg-gray-100 dark:bg-gray-800 rounded-lg border border-cyan-500/30">
                <p className="font-mono text-lg text-cyan-700 dark:text-cyan-300">Force = Mass × Acceleration</p>
            </div>
            <div>
                <label htmlFor="mass" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Mass</label>
                <div className="flex items-center">
                    <input type="number" id="mass" value={inputs.mass} onChange={handleInputChange('mass')} className={massInputClass} placeholder="e.g., 100" />
                     <select
                        id="massUnit"
                        value={massUnit}
                        onChange={(e) => {
                            triggerHapticFeedback(30);
                            setMassUnit(e.target.value);
                        }}
                        className={selectClass}
                        aria-label="Mass unit"
                    >
                        {Object.entries(massUnits).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </div>
                {errors.mass && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.mass}</p>}
            </div>
            <div>
                <label htmlFor="acceleration" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Acceleration</label>
                <div className="flex items-center">
                    <input type="number" id="acceleration" value={inputs.acceleration} onChange={handleInputChange('acceleration')} className={accelInputClass} placeholder="e.g., 9.81" />
                    <select
                        id="accelerationUnit"
                        value={accelerationUnit}
                        onChange={(e) => {
                            triggerHapticFeedback(30);
                            setAccelerationUnit(e.target.value);
                        }}
                        className={selectClass}
                        aria-label="Acceleration unit"
                    >
                        {Object.entries(accelUnits).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                </div>
                {errors.acceleration && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.acceleration}</p>}
            </div>
            {force !== null && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-600 dark:text-gray-400">Calculated Force</p>
                    <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400">{force} <span className="text-xl">N</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-700 dark:hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};