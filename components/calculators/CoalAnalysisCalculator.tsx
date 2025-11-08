import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

// Moved outside the component to prevent re-creation on every render, which caused focus loss.
const initialInputs = {
    w0: '', w1: '', w2: '', w3: '', w4: '', // Proximate
    c: '', h: '', s: '', n: '',             // Ultimate
    gcv: '',                                // Calorific
    kcal: '',                               // Conversion
};

const initialErrors = {
    w0: '', w1: '', w2: '', w3: '', w4: '',
    c: '', h: '', s: '', n: '', gcv: '', kcal: '',
};

type InputFieldId = keyof typeof initialInputs;

const Info: React.FC<{ text: string }> = ({ text }) => <span className="text-xs text-gray-400 font-normal"> - {text}</span>;

const InputField: React.FC<{
    id: InputFieldId;
    label: string;
    note?: string;
    unit?: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, note, unit = 'g', value, error, onChange }) => {
    const inputClass = `w-full bg-gray-700 border rounded-l-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-yellow-500' : 'border-gray-600 focus:ring-yellow-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-1">{label}{note && <Info text={note} />}</label>
            <div className="flex">
                <input type="number" step="0.001" id={id} value={value} onChange={onChange} className={inputClass} />
                <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>
            </div>
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const CoalAnalysisCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue < 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a non-negative number.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(Boolean);

    const { moisture, ash, volatileMatter, fixedCarbon } = useMemo(() => {
        const w0 = parseFloat(inputs.w0);
        const w1 = parseFloat(inputs.w1);
        const w2 = parseFloat(inputs.w2);
        const w3 = parseFloat(inputs.w3);
        const w4 = parseFloat(inputs.w4);
        const denominator = w1 - w0;

        let moisture: number | null = null;
        if (!isNaN(w1) && !isNaN(w2) && !isNaN(w0) && denominator > 0) {
            moisture = ((w1 - w2) / denominator) * 100;
        }

        let ash: number | null = null;
        if (!isNaN(w3) && !isNaN(w0) && !isNaN(w1) && denominator > 0) {
            ash = ((w3 - w0) / denominator) * 100;
        }
        
        let volatileMatter: number | null = null;
        if (!isNaN(w4) && !isNaN(w2) && !isNaN(w1) && !isNaN(w0) && denominator > 0) {
            // Corrected: Volatile matter is a loss, so W2 (after drying) > W4 (after heating)
            volatileMatter = ((w2 - w4) / denominator) * 100;
        }

        let fixedCarbon: number | null = null;
        if (moisture !== null && ash !== null && volatileMatter !== null) {
            fixedCarbon = 100 - (moisture + ash + volatileMatter);
        }
        
        return { moisture, ash, volatileMatter, fixedCarbon };
    }, [inputs]);

    const oxygen = useMemo(() => {
        const c = parseFloat(inputs.c);
        const h = parseFloat(inputs.h);
        const s = parseFloat(inputs.s);
        const n = parseFloat(inputs.n);
        if ([c, h, s, n].some(isNaN) || ash === null) return null;
        return 100 - (c + h + s + n + ash);
    }, [inputs, ash]);
    
    const ncv = useMemo(() => {
        const gcv = parseFloat(inputs.gcv);
        const h = parseFloat(inputs.h);
        if (isNaN(gcv) || isNaN(h)) return null;
        // Corrected: H is a percentage, so divide by 100
        return gcv - (9 * (h / 100) * 586);
    }, [inputs]);

    const mjkg = useMemo(() => {
        const kcal = parseFloat(inputs.kcal);
        if (isNaN(kcal)) return null;
        return kcal / 239;
    }, [inputs]);
    
    const ResultDisplay: React.FC<{ label: string, value: number | null, unit: string }> = ({ label, value, unit }) => (
        <div className="flex justify-between items-center py-1.5 border-b border-gray-700">
            <p className="text-gray-400">{label}:</p>
            <p className="text-lg font-bold text-yellow-300">{value !== null && !isNaN(value) ? `${value.toFixed(3)}${unit}` : '...'}</p>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-xl text-yellow-300 border-b border-yellow-700 pb-2">Proximate Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField id="w0" label="W₀" note="Empty crucible weight" value={inputs.w0} error={errors.w0} onChange={handleInputChange} />
                    <InputField id="w1" label="W₁" note="Sample before drying" value={inputs.w1} error={errors.w1} onChange={handleInputChange} />
                    <InputField id="w2" label="W₂" note="Sample after drying" value={inputs.w2} error={errors.w2} onChange={handleInputChange} />
                    <InputField id="w3" label="W₃" note="After ignition at 815°C" value={inputs.w3} error={errors.w3} onChange={handleInputChange} />
                    <InputField id="w4" label="W₄" note="After heating in covered crucible" value={inputs.w4} error={errors.w4} onChange={handleInputChange} />
                </div>
                <div className="pt-2">
                    <ResultDisplay label="Moisture (M%)" value={moisture} unit="%" />
                    <ResultDisplay label="Ash (A%)" value={ash} unit="%" />
                    <ResultDisplay label="Volatile Matter (VM%)" value={volatileMatter} unit="%" />
                    <ResultDisplay label="Fixed Carbon (FC%)" value={fixedCarbon} unit="%" />
                </div>
            </div>
            
            <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-xl text-yellow-300 border-b border-yellow-700 pb-2">Ultimate Analysis</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <InputField id="c" label="Carbon (C%)" note="from LECO/CHNS Analyzer" unit="%" value={inputs.c} error={errors.c} onChange={handleInputChange} />
                    <InputField id="h" label="Hydrogen (H%)" note="from CHNS Analyzer" unit="%" value={inputs.h} error={errors.h} onChange={handleInputChange} />
                    <InputField id="s" label="Sulphur (S%)" note="ASTM D4239" unit="%" value={inputs.s} error={errors.s} onChange={handleInputChange} />
                    <InputField id="n" label="Nitrogen (N%)" note="ASTM D5373" unit="%" value={inputs.n} error={errors.n} onChange={handleInputChange} />
                </div>
                 <div className="pt-2">
                    <ResultDisplay label="Oxygen (O%) by difference" value={oxygen} unit="%" />
                </div>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                <h3 className="font-semibold text-xl text-yellow-300 border-b border-yellow-700 pb-2">Calorific Value Conversion</h3>
                 <InputField id="gcv" label="Gross Calorific Value (GCV)" unit="kcal/kg" value={inputs.gcv} error={errors.gcv} onChange={handleInputChange} />
                <div className="pt-2">
                    <ResultDisplay label="Net Calorific Value (NCV)" value={ncv} unit=" kcal/kg" />
                </div>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                 <h3 className="font-semibold text-xl text-yellow-300 border-b border-yellow-700 pb-2">Energy Conversion</h3>
                <InputField id="kcal" label="Energy Value" unit="kcal/kg" value={inputs.kcal} error={errors.kcal} onChange={handleInputChange} />
                 <div className="pt-2">
                    <ResultDisplay label="Converted Value" value={mjkg} unit=" MJ/kg" />
                </div>
            </div>

            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-yellow-700 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};