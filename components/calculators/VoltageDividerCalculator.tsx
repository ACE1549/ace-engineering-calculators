
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

const resistanceUnits = { ohms: 'Ω', kiloohms: 'kΩ', megaohms: 'MΩ' };
const toOhmsConversion: { [key: string]: number } = { ohms: 1, kiloohms: 1000, megaohms: 1_000_000 };
const resistanceOptions = Object.entries(resistanceUnits).map(([value, label]) => ({ value, label }));

const initialInputs = { vin: '5', r1: '10', r2: '10' };
const initialErrors = { vin: '', r1: '', r2: '' };

export const VoltageDividerCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [r1Unit, setR1Unit] = useState('kiloohms');
    const [r2Unit, setR2Unit] = useState('kiloohms');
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
        } else if (numValue <= 0) {
            setErrors(prev => ({ ...prev, [field]: 'Must be positive.' }));
        } else {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setR1Unit('kiloohms');
        setR2Unit('kiloohms');
    };

    const hasErrors = Object.values(errors).some(e => e);
    // FIX: Added type assertion to resolve TypeScript error on `v.trim()`
    const hasRequiredInputs = Object.values(inputs).every(v => (v as string).trim() !== '');

    const vout = useMemo(() => {
        if (hasErrors || !hasRequiredInputs) return null;

        const vin = parseFloat(inputs.vin);
        const r1 = parseFloat(inputs.r1) * toOhmsConversion[r1Unit];
        const r2 = parseFloat(inputs.r2) * toOhmsConversion[r2Unit];
        
        if ([vin, r1, r2].some(isNaN)) return null;

        return vin * (r2 / (r1 + r2));
    }, [inputs, r1Unit, r2Unit, hasErrors, hasRequiredInputs]);
    
    useEffect(() => {
        if (vout !== null && vout.toFixed(4) !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = vout !== null ? vout.toFixed(4) : null;
    }, [vout]);
    
    const inputClass = (field: keyof typeof initialErrors) => `flex-grow bg-gray-700 p-2 rounded-md h-11 ${errors[field] ? 'border border-red-500' : 'border-gray-600'}`;


    return (
        <div className="space-y-4">
             <div className="text-center p-2 bg-gray-800 rounded-lg border border-amber-500/30">
                <p className="font-mono text-lg text-amber-300">V_out = V_in × (R₂ / (R₁ + R₂))</p>
            </div>
            <div>
                <label htmlFor="vin" className="block text-sm text-gray-400 mb-1">Input Voltage (V_in)</label>
                <input id="vin" type="number" value={inputs.vin} onChange={handleInputChange('vin')} className={`w-full bg-gray-700 p-2 rounded-md ${errors.vin ? 'border border-red-500' : 'border-gray-600'}`} />
                {errors.vin && <p className="text-red-400 text-sm mt-1">{errors.vin}</p>}
            </div>
            <div>
                <label htmlFor="r1" className="block text-sm text-gray-400 mb-1">Resistor 1 (R₁)</label>
                <div className="flex items-center space-x-2">
                    <input id="r1" type="number" value={inputs.r1} onChange={handleInputChange('r1')} className={inputClass('r1')} />
                    <SegmentedControl options={resistanceOptions} value={r1Unit} onChange={setR1Unit} colorClass="bg-amber-600" />
                </div>
                {errors.r1 && <p className="text-red-400 text-sm mt-1">{errors.r1}</p>}
            </div>
            <div>
                <label htmlFor="r2" className="block text-sm text-gray-400 mb-1">Resistor 2 (R₂)</label>
                 <div className="flex items-center space-x-2">
                    <input id="r2" type="number" value={inputs.r2} onChange={handleInputChange('r2')} className={inputClass('r2')} />
                    <SegmentedControl options={resistanceOptions} value={r2Unit} onChange={setR2Unit} colorClass="bg-amber-600" />
                </div>
                {errors.r2 && <p className="text-red-400 text-sm mt-1">{errors.r2}</p>}
            </div>
            {vout !== null && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Output Voltage (V_out)</p>
                    <p className="text-3xl font-bold text-amber-400">{vout.toFixed(4)} <span className="text-xl">V</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                 <button onClick={handleReset} className="flex items-center space-x-2 bg-amber-700 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
