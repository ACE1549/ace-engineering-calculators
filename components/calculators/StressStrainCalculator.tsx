import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

type CalcType = 'stress' | 'strain' | 'modulus';

const initialInputs = {
    force: '',
    area: '',
    deltaL: '',
    length: '',
    stress: '',
    strain: '',
};

const initialErrors = {
    force: '',
    area: '',
    deltaL: '',
    length: '',
    stress: '',
    strain: '',
};

const Input: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({id, label, value, error, onChange}) => {
    const inputClass = `w-full bg-gray-700 p-2 rounded ${error ? 'border border-red-500' : ''}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm text-gray-400 mb-1">{label}</label>
            <input type="number" id={id} value={value} onChange={onChange} className={inputClass} />
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>
    );
};

export const StressStrainCalculator: React.FC = () => {
    const [type, setType] = useState<CalcType>('stress');
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const handleTypeChange = (newType: CalcType) => {
        triggerHapticFeedback(30);
        setType(newType);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const F = parseFloat(inputs.force);
        const A = parseFloat(inputs.area);
        const dL = parseFloat(inputs.deltaL);
        const L = parseFloat(inputs.length);
        const sigma = parseFloat(inputs.stress);
        const epsilon = parseFloat(inputs.strain);

        switch (type) {
            case 'stress':
                if (F > 0 && A > 0) return { value: (F / A).toFixed(4), unit: 'MPa', label: 'Stress (σ or τ)' };
                return null;
            case 'strain':
                if (dL > 0 && L > 0) return { value: (dL / L).toFixed(4), unit: '', label: 'Strain (ε)' };
                return null;
            case 'modulus':
                 if (sigma > 0 && epsilon > 0) return { value: (sigma / epsilon).toFixed(4), unit: 'GPa', label: "Young's Modulus (E)" };
                return null;
            default:
                return null;
        }
    }, [type, inputs, hasErrors]);
    
    return (
        <div className="space-y-4">
             <div className="bg-gray-800 p-1 rounded-lg flex space-x-1">
                <button onClick={() => handleTypeChange('stress')} className={`w-1/3 py-2 rounded-md font-semibold ${type === 'stress' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}>Stress</button>
                <button onClick={() => handleTypeChange('strain')} className={`w-1/3 py-2 rounded-md font-semibold ${type === 'strain' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}>Strain</button>
                <button onClick={() => handleTypeChange('modulus')} className={`w-1/3 py-2 rounded-md font-semibold ${type === 'modulus' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}>Modulus</button>
            </div>
            
            {type === 'stress' && <div className="space-y-2">
                <p className="text-sm text-gray-400">Calculate Normal (σ) or Shear (τ) Stress.</p>
                <Input id="force" label="Force (F) in Newtons" value={inputs.force} error={errors.force} onChange={handleInputChange} />
                <Input id="area" label="Area (A) in mm²" value={inputs.area} error={errors.area} onChange={handleInputChange} />
            </div>}
            
            {type === 'strain' && <div className="space-y-2">
                <p className="text-sm text-gray-400">Calculate Strain (ε).</p>
                <Input id="deltaL" label="Change in Length (δL)" value={inputs.deltaL} error={errors.deltaL} onChange={handleInputChange} />
                <Input id="length" label="Original Length (L)" value={inputs.length} error={errors.length} onChange={handleInputChange} />
            </div>}
            
            {type === 'modulus' && <div className="space-y-2">
                 <p className="text-sm text-gray-400">Calculate Young's Modulus (E).</p>
                 <Input id="stress" label="Stress (σ) in GPa" value={inputs.stress} error={errors.stress} onChange={handleInputChange} />
                 <Input id="strain" label="Strain (ε) (dimensionless)" value={inputs.strain} error={errors.strain} onChange={handleInputChange} />
            </div>}

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">{result.label}</p>
                    <p className="text-4xl font-bold text-teal-400">{result.value} <span className="text-2xl">{result.unit}</span></p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};