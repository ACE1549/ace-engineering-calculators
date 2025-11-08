import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = { load: '', length: '', modulus: '', inertia: '' };
const initialErrors = { load: '', length: '', modulus: '', inertia: '' };

export const BeamDeflectionCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Value must be positive.' }));
        } else {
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

        const P = parseFloat(inputs.load);
        const L = parseFloat(inputs.length);
        const E = parseFloat(inputs.modulus) * 1e9; // GPa to Pa
        const I = parseFloat(inputs.inertia) * 1e-12; // mm^4 to m^4

        if (E === 0 || I === 0) return null;

        const deflection = (P * L**3) / (48 * E * I); // in meters
        return (deflection * 1000).toFixed(4); // convert to mm
    }, [inputs, hasErrors, hasAllInputs]);

    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${
            errors[field] ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-sky-500'
        }`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="load" className="block text-sm font-medium text-gray-400 mb-1">Load (P) in Newtons</label>
                <input type="number" id="load" value={inputs.load} onChange={handleInputChange} className={inputClass('load')} />
                {errors.load && <p className="text-red-400 text-sm mt-1">{errors.load}</p>}
            </div>
            <div>
                <label htmlFor="length" className="block text-sm font-medium text-gray-400 mb-1">Beam Length (L) in meters</label>
                <input type="number" id="length" value={inputs.length} onChange={handleInputChange} className={inputClass('length')} />
                {errors.length && <p className="text-red-400 text-sm mt-1">{errors.length}</p>}
            </div>
            <div>
                <label htmlFor="modulus" className="block text-sm font-medium text-gray-400 mb-1">Modulus of Elasticity (E) in GPa</label>
                <input type="number" id="modulus" value={inputs.modulus} onChange={handleInputChange} className={inputClass('modulus')} />
                {errors.modulus && <p className="text-red-400 text-sm mt-1">{errors.modulus}</p>}
            </div>
            <div>
                <label htmlFor="inertia" className="block text-sm font-medium text-gray-400 mb-1">Moment of Inertia (I) in mm⁴</label>
                <input type="number" id="inertia" value={inputs.inertia} onChange={handleInputChange} className={inputClass('inertia')} />
                {errors.inertia && <p className="text-red-400 text-sm mt-1">{errors.inertia}</p>}
            </div>
            {result !== null && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Maximum Deflection (δ)</p>
                    <p className="text-3xl font-bold text-sky-400">{result} <span className="text-xl">mm</span></p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-sky-700 hover:bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};