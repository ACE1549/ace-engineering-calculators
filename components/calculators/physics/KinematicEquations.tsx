import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

type Target = 'v' | 'v0' | 'a' | 't' | 'dx';
type Inputs = { v: string; v0: string; a: string; t: string; dx: string };

const initialInputs: Inputs = { v: '', v0: '', a: '', t: '', dx: '' };
const initialErrors: Inputs = { v: '', v0: '', a: '', t: '', dx: '' };

const labels: Record<Target, { label: string, unit: string }> = {
    v: { label: 'Final Velocity (v)', unit: 'm/s' },
    v0: { label: 'Initial Velocity (v₀)', unit: 'm/s' },
    a: { label: 'Acceleration (a)', unit: 'm/s²' },
    t: { label: 'Time (t)', unit: 's' },
    dx: { label: 'Displacement (Δx)', unit: 'm' },
};

const format = (n: number) => Number(n.toPrecision(5));

export const KinematicEquations: React.FC = () => {
    const [target, setTarget] = useState<Target>('v');
    const [inputs, setInputs] = useState<Inputs>(initialInputs);
    const [errors, setErrors] = useState<Inputs>(initialErrors);
    const [result, setResult] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setInputs(p => ({...p, [id]: value}));
        if (value.trim() !== '' && value.trim() !== '-' && isNaN(Number(value))) {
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

        let res: number | null = null;
        let solution = '';
        
        const v = inputs.v !== '' ? parseFloat(inputs.v) : NaN;
        const v0 = inputs.v0 !== '' ? parseFloat(inputs.v0) : NaN;
        const a = inputs.a !== '' ? parseFloat(inputs.a) : NaN;
        const t = inputs.t !== '' ? parseFloat(inputs.t) : NaN;
        const dx = inputs.dx !== '' ? parseFloat(inputs.dx) : NaN;

        try {
            switch(target) {
                case 'v':
                    if(!isNaN(v0) && !isNaN(a) && !isNaN(t)) res = v0 + a * t;
                    else if(!isNaN(v0) && !isNaN(a) && !isNaN(dx)) res = Math.sqrt(v0**2 + 2*a*dx);
                    break;
                case 'v0':
                    if(!isNaN(v) && !isNaN(a) && !isNaN(t)) res = v - a * t;
                    else if(!isNaN(v) && !isNaN(a) && !isNaN(dx)) res = Math.sqrt(v**2 - 2*a*dx);
                    break;
                case 'a':
                    if(!isNaN(v) && !isNaN(v0) && !isNaN(t) && t !== 0) res = (v - v0) / t;
                    else if(!isNaN(v) && !isNaN(v0) && !isNaN(dx) && dx !== 0) res = (v**2 - v0**2) / (2*dx);
                    break;
                case 't':
                     if(!isNaN(v) && !isNaN(v0) && !isNaN(a) && a !== 0) res = (v - v0) / a;
                    break;
                case 'dx':
                     if(!isNaN(v0) && !isNaN(t) && !isNaN(a)) res = v0*t + 0.5*a*t**2;
                    else if(!isNaN(v) && !isNaN(v0) && !isNaN(a) && a !== 0) res = (v**2 - v0**2) / (2*a);
                    break;
            }

            if (res !== null && !isNaN(res)) {
                solution = `${labels[target].label} = ${format(res)} ${labels[target].unit}`;
            } else {
                solution = 'Insufficient information or invalid inputs to solve.';
            }
        } catch {
            solution = 'Calculation error. Check for division by zero or square roots of negative numbers.'
        }
        
        setResult(solution);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setResult(null);
    };

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Calculate for:</label>
                <select value={target} onChange={e => setTarget(e.target.value as Target)} className="w-full bg-gray-700 p-2 rounded">
                    {Object.entries(labels).map(([key, {label}]) => <option key={key} value={key}>{label}</option>)}
                </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(labels).map(([key, {label, unit}]) => (
                    <div key={key}>
                        <label htmlFor={key} className="block text-sm text-gray-400 mb-1">{label} ({unit})</label>
                        <input id={key} type="number" value={inputs[key as Target]}
                               onChange={handleInputChange}
                               disabled={key === target}
                               className={`w-full bg-gray-700 p-2 rounded disabled:bg-gray-800 ${errors[key as Target] ? 'border border-red-500' : ''}`} />
                        {errors[key as Target] && <p className="text-red-400 text-xs mt-1">{errors[key as Target]}</p>}
                    </div>
                ))}
            </div>
            <div className="flex justify-between items-center pt-2">
                <button onClick={handleSolve} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-lg">Solve</button>
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {result && <div className="bg-gray-800 p-4 rounded-lg text-center"><p className="text-xl font-bold text-cyan-300">{result}</p></div>}
        </div>
    );
};