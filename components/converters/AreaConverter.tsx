
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SwapIcon } from '../icons/SwapIcon';

const units: { [key: string]: { name: string; factor: number } } = {
  sq_meter: { name: 'Square Meter (m²)', factor: 1 },
  sq_kilometer: { name: 'Square Kilometer (km²)', factor: 1e6 },
  sq_centimeter: { name: 'Square Centimeter (cm²)', factor: 1e-4 },
  hectare: { name: 'Hectare (ha)', factor: 1e4 },
  sq_foot: { name: 'Square Foot (ft²)', factor: 0.092903 },
  sq_inch: { name: 'Square Inch (in²)', factor: 0.00064516 },
  acre: { name: 'Acre (ac)', factor: 4046.86 },
};

const initialState = {
    value: '1',
    fromUnit: 'hectare',
    toUnit: 'acre',
    error: '',
};

const UnitSelect: React.FC<{ value: string, onChange: (val: string) => void }> = ({ value, onChange }) => (
    <select value={value} onChange={e => onChange(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-rose-500 h-10">
        {Object.keys(units).map(key => <option key={key} value={key}>{units[key].name}</option>)}
    </select>
);

export const AreaConverter: React.FC = () => {
    const [value, setValue] = useState(initialState.value);
    const [fromUnit, setFromUnit] = useState(initialState.fromUnit);
    const [toUnit, setToUnit] = useState(initialState.toUnit);
    const [error, setError] = useState(initialState.error);
    const previousResultRef = useRef<string | undefined>(undefined);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        if (newValue.trim() !== '' && isNaN(parseFloat(newValue))) {
            setError('Please enter a valid number.');
        } else {
            setError('');
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setValue(initialState.value);
        setFromUnit(initialState.fromUnit);
        setToUnit(initialState.toUnit);
        setError(initialState.error);
    };

    const result = useMemo(() => {
        if (error) return '';
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return '';

        const valueInBaseUnit = numValue * units[fromUnit].factor;
        const convertedValue = valueInBaseUnit / units[toUnit].factor;
        
        return convertedValue.toPrecision(6);
    }, [value, fromUnit, toUnit, error]);

    useEffect(() => {
        if (result && result !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result;
    }, [result]);

    const handleSwap = () => {
        triggerHapticFeedback(30);
        setFromUnit(toUnit);
        setToUnit(fromUnit);
    };
    
    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-rose-500'}`;

    return (
        <div className="space-y-4">
            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="fromValue" className="block text-sm font-medium text-gray-400 mb-1">From</label>
                    <input type="number" id="fromValue" value={value} onChange={handleValueChange} className={inputClass} />
                    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <div className="w-48">
                    <UnitSelect value={fromUnit} onChange={setFromUnit} />
                </div>
            </div>

            <div className="flex items-center justify-center">
                <button
                    onClick={handleSwap}
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    aria-label="Swap units"
                >
                    <SwapIcon className="h-4 w-4" />
                    <span>Swap Units</span>
                </button>
            </div>

            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="toValue" className="block text-sm font-medium text-gray-400 mb-1">To</label>
                    <input type="text" id="toValue" value={result} readOnly className="w-full bg-gray-800 border border-gray-600 rounded-md p-2 text-white text-2xl font-bold cursor-default" />
                </div>
                 <div className="w-48">
                    <UnitSelect value={toUnit} onChange={setToUnit} />
                </div>
            </div>
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-rose-700 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
