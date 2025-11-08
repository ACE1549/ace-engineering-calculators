import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    TL: '',
    TH: '',
};

const initialErrors = {
    TL: '',
    TH: '',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    value: string;
    error: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, value, error, onChange }) => {
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-teal-500' : 'border-gray-600 focus:ring-teal-500'}`;
    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label} (Kelvin)</label>
            <input type="number" id={id} value={value} onChange={onChange} className={inputClass} min="0" />
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
        </div>
    );
};

export const CarnotEfficiencyCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    
    const validate = (currentInputs: typeof initialInputs) => {
        const tempErrors = { TL: '', TH: '' };
        const TL = parseFloat(currentInputs.TL);
        const TH = parseFloat(currentInputs.TH);

        if (currentInputs.TL.trim() !== '' && (isNaN(TL) || TL < 0)) {
            tempErrors.TL = 'Must be non-negative.';
        }
        if (currentInputs.TH.trim() !== '' && (isNaN(TH) || TH <= 0)) {
            tempErrors.TH = 'Must be positive.';
        }

        if (!tempErrors.TL && !tempErrors.TH && currentInputs.TL.trim() !== '' && currentInputs.TH.trim() !== '') {
            if (TH <= TL) {
                tempErrors.TH = 'Hot temp must be > Cold temp.';
                tempErrors.TL = 'Cold temp must be < Hot temp.';
            }
        }
        return tempErrors;
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newInputs = { ...inputs, [e.target.id]: e.target.value };
        setInputs(newInputs);
        setErrors(validate(newInputs));
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const TL = parseFloat(inputs.TL); // Low temp
        const TH = parseFloat(inputs.TH); // High temp

        if (TH > 0 && TL >= 0 && TH > TL) {
            const efficiency = (1 - (TL / TH)) * 100;
            return { value: efficiency.toFixed(4) };
        }
        return null;
    }, [inputs, hasErrors]);
    
    return (
        <div className="space-y-4">
            <InputField id="TL" label="Cold Reservoir Temperature (T_L)" value={inputs.TL} error={errors.TL} onChange={handleInputChange} />
            <InputField id="TH" label="Hot Reservoir Temperature (T_H)" value={inputs.TH} error={errors.TH} onChange={handleInputChange} />

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Maximum Efficiency (η_max)</p>
                    <p className="text-5xl font-bold text-teal-400">{result.value}%</p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-teal-700 hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};