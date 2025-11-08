
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    baseFront: '32',
    baseRear: '32',
    load: 'normal',
};

const initialErrors = {
    baseFront: '',
    baseRear: '',
};

export const TirePressureCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setInputs(prev => ({ ...prev, [id]: value }));

        if (id === 'baseFront' || id === 'baseRear') {
            const numValue = parseFloat(value);
            if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
                setErrors(prev => ({ ...prev, [id]: 'Pressure must be positive.' }));
            } else {
                setErrors(prev => ({ ...prev, [id]: '' }));
            }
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

        const baseFront = parseFloat(inputs.baseFront);
        const baseRear = parseFloat(inputs.baseRear);

        if (isNaN(baseFront) || isNaN(baseRear) || baseFront <= 0 || baseRear <= 0) {
            return null;
        }
        
        let recommendedFront = baseFront;
        let recommendedRear = baseRear;

        switch (inputs.load) {
            case 'light':
                // A slight decrease for comfort, max 2 PSI
                recommendedFront = Math.max(baseFront - 2, 28); 
                recommendedRear = Math.max(baseRear - 2, 28);
                break;
            case 'heavy':
                // Increase pressure for heavy loads
                recommendedFront = baseFront + 4;
                recommendedRear = baseRear + 6;
                break;
            case 'normal':
            default:
                // No change
                break;
        }

        return {
            front: recommendedFront.toFixed(4),
            rear: recommendedRear.toFixed(4),
        };

    }, [inputs, hasErrors]);

    const inputClass = (field: keyof typeof errors) =>
        `w-full bg-gray-700 border rounded p-2 focus:ring-2 ${errors[field] ? 'border-red-500 focus:ring-blue-500' : 'border-gray-600 focus:ring-blue-500'}`;

    return (
        <div className="space-y-4">
             <p className="text-xs text-center text-gray-500 bg-gray-800 p-2 rounded-md">Disclaimer: This is an estimation. Always consult your vehicle's manual and the sticker on the driver's side door jamb for official recommendations.</p>
            <div>
                <label htmlFor="baseFront" className="block text-sm font-medium text-gray-400 mb-1">Base Front Tire Pressure (PSI)</label>
                <input type="number" id="baseFront" value={inputs.baseFront} onChange={handleInputChange} className={inputClass('baseFront')} placeholder="e.g., 32" />
                {errors.baseFront && <p className="text-red-400 text-sm mt-1">{errors.baseFront}</p>}
            </div>
            <div>
                <label htmlFor="baseRear" className="block text-sm font-medium text-gray-400 mb-1">Base Rear Tire Pressure (PSI)</label>
                <input type="number" id="baseRear" value={inputs.baseRear} onChange={handleInputChange} className={inputClass('baseRear')} placeholder="e.g., 32" />
                {errors.baseRear && <p className="text-red-400 text-sm mt-1">{errors.baseRear}</p>}
            </div>
             <div>
                <label htmlFor="load" className="block text-sm font-medium text-gray-400 mb-1">Current Vehicle Load</label>
                <select id="load" value={inputs.load} onChange={handleInputChange} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-blue-500">
                    <option value="light">Light (Driver only)</option>
                    <option value="normal">Normal (2-3 Passengers)</option>
                    <option value="heavy">Heavy (Full passengers + Cargo)</option>
                </select>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400 mb-2">Recommended Tire Pressure</p>
                    <div className="flex justify-around">
                        <div>
                            <p className="text-gray-300">Front</p>
                            <p className="text-3xl font-bold text-blue-400">{result.front} <span className="text-xl">PSI</span></p>
                        </div>
                         <div>
                            <p className="text-gray-300">Rear</p>
                            <p className="text-3xl font-bold text-blue-400">{result.rear} <span className="text-xl">PSI</span></p>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
