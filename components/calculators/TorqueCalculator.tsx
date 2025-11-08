
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

// --- Units and Conversions ---
const forceUnits = { N: 'N', lbf: 'lbf' };
const radiusUnits = { m: 'm', cm: 'cm', ft: 'ft', in: 'in' };
const outputUnits = { Nm: 'N·m', ft_lbf: 'ft·lbf' };

const toNewtons: { [key: string]: number } = { N: 1, lbf: 4.44822 };
const toMeters: { [key: string]: number } = { m: 1, cm: 0.01, ft: 0.3048, in: 0.0254 };
const fromNm: { [key: string]: number } = { Nm: 1, ft_lbf: 0.737562 };

const forceOptions = Object.entries(forceUnits).map(([value, label]) => ({ value, label }));
const radiusOptions = Object.entries(radiusUnits).map(([value, label]) => ({ value, label }));
const outputOptions = Object.entries(outputUnits).map(([value, label]) => ({ value, label }));

const initialInputs = { force: '', radius: '', angle: '90' };
const initialErrors = { force: '', radius: '', angle: '' };

export const TorqueCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [forceUnit, setForceUnit] = useState('N');
    const [radiusUnit, setRadiusUnit] = useState('m');
    const [outputUnit, setOutputUnit] = useState('Nm');
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (field: keyof typeof initialInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setInputs(prev => ({ ...prev, [field]: value }));
        
        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, [field]: '' }));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue)) {
            setErrors(prev => ({ ...prev, [field]: 'Invalid number.' }));
        } else if (field !== 'angle' && numValue <= 0) {
            setErrors(prev => ({ ...prev, [field]: 'Must be positive.' }));
        } else {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setForceUnit('N');
        setRadiusUnit('m');
        setOutputUnit('Nm');
    };

    const hasErrors = Object.values(errors).some(e => e);
    const hasRequiredInputs = inputs.force.trim() !== '' && inputs.radius.trim() !== '';

    const torqueInNm = useMemo(() => {
        if (hasErrors || !hasRequiredInputs) return null;

        const F = parseFloat(inputs.force);
        const r = parseFloat(inputs.radius);
        const theta = parseFloat(inputs.angle) * (Math.PI / 180); // to radians

        if (isNaN(F) || isNaN(r) || isNaN(theta)) return null;

        const forceInN = F * toNewtons[forceUnit];
        const radiusInM = r * toMeters[radiusUnit];

        return forceInN * radiusInM * Math.sin(theta);
    }, [inputs, forceUnit, radiusUnit, hasErrors, hasRequiredInputs]);

    const displayResult = useMemo(() => {
        if (torqueInNm === null) return null;
        const converted = torqueInNm * fromNm[outputUnit];
        return converted.toFixed(4);
    }, [torqueInNm, outputUnit]);

    useEffect(() => {
        if (displayResult && displayResult !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = displayResult || null;
    }, [displayResult]);
    
    const inputClass = (field: keyof typeof initialErrors) => `flex-grow bg-gray-700 p-2 rounded-md h-11 ${errors[field] ? 'border border-red-500' : 'border-gray-600'}`;


    return (
        <div className="space-y-4">
            <div className="text-center p-2 bg-gray-800 rounded-lg border border-teal-500/30">
                <p className="font-mono text-lg text-teal-300">Torque (τ) = r × F × sin(θ)</p>
            </div>
            <div>
                <label htmlFor="force" className="block text-sm text-gray-400 mb-1">Force (F)</label>
                <div className="flex items-center space-x-2">
                    <input type="number" id="force" value={inputs.force} onChange={handleInputChange('force')} className={inputClass('force')} />
                    <SegmentedControl options={forceOptions} value={forceUnit} onChange={setForceUnit} colorClass="bg-teal-600" />
                </div>
                 {errors.force && <p className="text-red-400 text-sm mt-1">{errors.force}</p>}
            </div>
            <div>
                <label htmlFor="radius" className="block text-sm text-gray-400 mb-1">Radius (r)</label>
                <div className="flex items-center space-x-2">
                    <input type="number" id="radius" value={inputs.radius} onChange={handleInputChange('radius')} className={inputClass('radius')} />
                    <SegmentedControl options={radiusOptions} value={radiusUnit} onChange={setRadiusUnit} colorClass="bg-teal-600" />
                </div>
                 {errors.radius && <p className="text-red-400 text-sm mt-1">{errors.radius}</p>}
            </div>
            <div>
                <label htmlFor="angle" className="block text-sm text-gray-400 mb-1">Angle (θ) in degrees</label>
                <input type="number" id="angle" value={inputs.angle} onChange={handleInputChange('angle')} className={`w-full bg-gray-700 p-2 rounded-md ${errors.angle ? 'border border-red-500' : 'border-gray-600'}`} />
                 {errors.angle && <p className="text-red-400 text-sm mt-1">{errors.angle}</p>}
            </div>
            {displayResult !== null && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4">
                    <div className="flex justify-between items-center mb-2">
                         <p className="text-gray-400">Torque (τ)</p>
                         <SegmentedControl options={outputOptions} value={outputUnit} onChange={setOutputUnit} colorClass="bg-teal-600" />
                    </div>
                    <p className="text-3xl font-bold text-teal-400 text-center">{displayResult}</p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                 <button onClick={handleReset} className="flex items-center space-x-2 bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
