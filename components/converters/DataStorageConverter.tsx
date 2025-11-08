

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SwapIcon } from '../icons/SwapIcon';

const units: { [key: string]: { name: string; factor: number } } = {
  byte: { name: 'Byte (B)', factor: 1 },
  kilobyte: { name: 'Kilobyte (KB)', factor: 1024 },
  megabyte: { name: 'Megabyte (MB)', factor: 1024 ** 2 },
  gigabyte: { name: 'Gigabyte (GB)', factor: 1024 ** 3 },
  terabyte: { name: 'Terabyte (TB)', factor: 1024 ** 4 },
  petabyte: { name: 'Petabyte (PB)', factor: 1024 ** 5 },
};

const initialState = {
    value: '1024',
    fromUnit: 'megabyte',
    toUnit: 'gigabyte',
    error: '',
};

const UnitSelect: React.FC<{ value: string, onChange: (val: string) => void }> = ({ value, onChange }) => (
    <select value={value} onChange={e => onChange(e.target.value)} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 h-10">
        {Object.keys(units).map(key => <option key={key} value={key}>{units[key].name}</option>)}
    </select>
);

export const DataStorageConverter: React.FC = () => {
    const [value, setValue] = useState(initialState.value);
    const [fromUnit, setFromUnit] = useState(initialState.fromUnit);
    const [toUnit, setToUnit] = useState(initialState.toUnit);
    const [error, setError] = useState(initialState.error);
    const previousResultRef = useRef<string | undefined>(undefined);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);

        if (newValue.trim() === '') {
            setError('');
            return;
        }

        const numValue = parseFloat(newValue);
        if (isNaN(numValue)) {
            setError('Please enter a valid number.');
        } else if (numValue < 0) {
            setError('Value cannot be negative.');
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
        if (isNaN(numValue) || numValue < 0) return '';

        const valueInBaseUnit = numValue * units[fromUnit].factor;
        const convertedValue = valueInBaseUnit / units[toUnit].factor;
        
        return convertedValue % 1 === 0 ? convertedValue.toString() : convertedValue.toFixed(6);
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

    const inputClass = `w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-rose-500'}`;

    return (
        <div className="space-y-4">
            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="fromValue" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">From</label>
                    <input type="number" id="fromValue" value={value} onChange={handleValueChange} className={inputClass} min="0" />
                    {error && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <div className="w-48">
                    <UnitSelect value={fromUnit} onChange={setFromUnit} />
                </div>
            </div>

            <div className="flex items-center justify-center">
                <button
                    onClick={handleSwap}
                    className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    aria-label="Swap units"
                >
                    <SwapIcon className="h-4 w-4" />
                    <span>Swap Units</span>
                </button>
            </div>

            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="toValue" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">To</label>
                    <input type="text" id="toValue" value={result} readOnly className="w-full bg-gray-200 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white text-2xl font-bold cursor-default" />
                </div>
                 <div className="w-48">
                    <UnitSelect value={toUnit} onChange={setToUnit} />
                </div>
            </div>
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-500 dark:bg-rose-700 dark:hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};