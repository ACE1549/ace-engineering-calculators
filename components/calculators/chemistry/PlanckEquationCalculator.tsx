import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

type Target = 'energy' | 'frequency' | 'wavelength';
type Inputs = { energy: string; frequency: string; wavelength: string };

const initialInputs: Inputs = { energy: '', frequency: '', wavelength: '' };
const initialErrors: Inputs = { energy: '', frequency: '', wavelength: '' };

const h = 6.62607015e-34; // Planck's constant (J·s)
const c = 299792458; // Speed of light (m/s)

export const PlanckEquationCalculator: React.FC = () => {
    const [target, setTarget] = useState<Target>('energy');
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialErrors);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof Inputs, value: string };
        setInputs(p => ({...p, [id]: value}));

        if (value.trim() !== '' && Number.isNaN(Number(value))) {
            setErrors(p => ({...p, [id]: 'Invalid number' }));
        } else {
             setErrors(p => ({...p, [id]: '' }));
        }
    };
    
    const handleSolve = () => {
        triggerHapticFeedback(50);
        if (Object.values(errors).some(e => e)) {
            setResult('Please fix errors before solving.');
            return;
        }

        let res: { value: number, unit: string } | null = null;
        let solution = '';

        const E = parseFloat(inputs.energy);
        const f = parseFloat(inputs.frequency);
        const lambda = parseFloat(inputs.wavelength) * 1e-9; // convert nm to m

        try {
             switch (target) {
                case 'energy':
                    if (!isNaN(f)) res = { value: h * f, unit: 'J' };
                    else if (!isNaN(lambda) && lambda > 0) res = { value: (h * c) / lambda, unit: 'J' };
                    break;
                case 'frequency':
                    if (!isNaN(E)) res = { value: E / h, unit: 'Hz' };
                    else if (!isNaN(lambda) && lambda > 0) res = { value: c / lambda, unit: 'Hz' };
                    break;
                case 'wavelength':
                    if (!isNaN(E) && E > 0) res = { value: ((h * c) / E) * 1e9, unit: 'nm' };
                    else if (!isNaN(f) && f > 0) res = { value: (c / f) * 1e9, unit: 'nm' };
                    break;
            }
            if (res) {
                solution = `${res.value.toExponential(4)} ${res.unit}`;
            } else {
                solution = 'Insufficient or invalid inputs.';
            }
        } catch { solution = 'Calculation error.'; }

        setResult(solution);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setResult(null);
    };

    const InputField: React.FC<{id: keyof Inputs, label: string}> = ({ id, label }) => (
        <div>
            <label className="text-sm text-gray-400">{label}</label>
            <input 
                type="number" 
                value={inputs[id]} 
                onChange={handleInputChange} 
                id={id} 
                disabled={target === id} 
                className={`w-full bg-gray-700 p-2 rounded disabled:bg-gray-800 ${errors[id] ? 'border border-red-500' : ''}`}
            />
            {errors[id] && <p className="text-red-400 text-xs mt-1">{errors[id]}</p>}
        </div>
    );

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={e => setTarget(e.target.value as Target)} className="w-full bg-gray-700 p-2 rounded">
                    <option value="energy">Energy (E)</option>
                    <option value="frequency">Frequency (f)</option>
                    <option value="wavelength">Wavelength (λ)</option>
                </select>
            </div>
            <div className="space-y-2">
                <InputField id="energy" label="Energy (E) in Joules (J)" />
                <InputField id="frequency" label="Frequency (f) in Hertz (Hz)" />
                <InputField id="wavelength" label="Wavelength (λ) in nanometers (nm)" />
            </div>
             <div className="flex justify-between items-center pt-2">
                <button onClick={handleSolve} className="w-full bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-4 rounded-lg">Solve</button>
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {result && <div className="bg-gray-800 p-4 rounded-lg text-center"><p className="text-xl font-bold text-violet-300">{result}</p></div>}
        </div>
    );
};