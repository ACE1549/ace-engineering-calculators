
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

const resistanceUnits = { ohms: 'Ω', kiloohms: 'kΩ', megaohms: 'MΩ' };
const capacitanceUnits = { F: 'F', uF: 'μF', nF: 'nF', pF: 'pF' };

const toOhms: { [key: string]: number } = { ohms: 1, kiloohms: 1e3, megaohms: 1e6 };
const toFarads: { [key: string]: number } = { F: 1, uF: 1e-6, nF: 1e-9, pF: 1e-12 };

const resistanceOptions = Object.entries(resistanceUnits).map(([value, label]) => ({ value, label }));
const capacitanceOptions = Object.entries(capacitanceUnits).map(([value, label]) => ({ value, label }));

const initialInputs = { R: '10', C: '0.1' };
const initialErrors = { R: '', C: '' };

export const RcFilterCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [rUnit, setRUnit] = useState('kiloohms');
    const [cUnit, setCUnit] = useState('uF');
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (field: keyof typeof initialInputs) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setInputs(prev => ({ ...prev, [field]: value }));
        
        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, [field]: '' }));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue) || numValue <= 0) {
            setErrors(prev => ({ ...prev, [field]: 'Must be positive.' }));
        } else {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setRUnit('kiloohms');
        setCUnit('uF');
    };

    const hasErrors = Object.values(errors).some(e => e);
    // FIX: Added type assertion to resolve TypeScript error on `v.trim()`
    const hasRequiredInputs = Object.values(inputs).every(v => (v as string).trim() !== '');

    const cutoffFrequency = useMemo(() => {
        if (hasErrors || !hasRequiredInputs) return null;

        const R_ohms = parseFloat(inputs.R) * toOhms[rUnit];
        const C_farads = parseFloat(inputs.C) * toFarads[cUnit];
        
        if (isNaN(R_ohms) || isNaN(C_farads)) return null;

        return 1 / (2 * Math.PI * R_ohms * C_farads);
    }, [inputs, rUnit, cUnit, hasErrors, hasRequiredInputs]);
    
    useEffect(() => {
        if (cutoffFrequency !== null && cutoffFrequency.toFixed(4) !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = cutoffFrequency !== null ? cutoffFrequency.toFixed(4) : null;
    }, [cutoffFrequency]);
    
    const formatFrequency = (freq: number | null) => {
        if (freq === null) return { value: '', unit: '' };
        if (freq >= 1e6) return { value: (freq / 1e6).toFixed(4), unit: 'MHz' };
        if (freq >= 1e3) return { value: (freq / 1e3).toFixed(4), unit: 'kHz' };
        return { value: freq.toFixed(4), unit: 'Hz' };
    };
    
    const displayResult = formatFrequency(cutoffFrequency);
    
    const inputClass = (field: keyof typeof initialErrors) => `flex-grow bg-gray-700 p-2 rounded-md h-11 ${errors[field] ? 'border border-red-500' : 'border-gray-600'}`;


    return (
        <div className="space-y-4">
             <div className="text-center p-2 bg-gray-800 rounded-lg border border-fuchsia-500/30">
                <p className="font-mono text-lg text-fuchsia-300">f_c = 1 / (2πRC)</p>
            </div>
            <div>
                <label htmlFor="R" className="block text-sm text-gray-400 mb-1">Resistance (R)</label>
                <div className="flex items-center space-x-2">
                    <input id="R" type="number" value={inputs.R} onChange={handleInputChange('R')} className={inputClass('R')} />
                    <SegmentedControl options={resistanceOptions} value={rUnit} onChange={setRUnit} colorClass="bg-fuchsia-600" />
                </div>
                {errors.R && <p className="text-red-400 text-sm mt-1">{errors.R}</p>}
            </div>
            <div>
                <label htmlFor="C" className="block text-sm text-gray-400 mb-1">Capacitance (C)</label>
                 <div className="flex items-center space-x-2">
                    <input id="C" type="number" value={inputs.C} onChange={handleInputChange('C')} className={inputClass('C')} />
                    <SegmentedControl options={capacitanceOptions} value={cUnit} onChange={setCUnit} colorClass="bg-fuchsia-600" />
                </div>
                {errors.C && <p className="text-red-400 text-sm mt-1">{errors.C}</p>}
            </div>
            {cutoffFrequency !== null && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Cutoff Frequency (f_c)</p>
                    <p className="text-3xl font-bold text-fuchsia-400">{displayResult.value} <span className="text-xl">{displayResult.unit}</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                 <button onClick={handleReset} className="flex items-center space-x-2 bg-fuchsia-700 hover:bg-fuchsia-600 text-white font-semibold py-2 px-4 rounded-lg">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
