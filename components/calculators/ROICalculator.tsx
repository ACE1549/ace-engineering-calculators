import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    initialInvestment: '',
    finalValue: '',
};

const initialErrors = {
    initialInvestment: '',
    finalValue: '',
};

const currencies: { [key: string]: string } = {
    USD: '$', EUR: '€', GBP: '£', INR: '₹', PKR: 'Rs.', CAD: 'C$', AUD: 'A$',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    unit?: string;
    placeholder?: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, unit, placeholder, value, error, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>
            <input
                type="number"
                id={id}
                value={value}
                onChange={onChange}
                className={`w-full bg-gray-700 border-t border-b border-r rounded-r-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500'}`}
                min="0"
                placeholder={placeholder}
            />
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const ROICalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [currency, setCurrency] = useState('USD');
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && isNaN(numValue)) {
            error = 'Invalid number';
        } else if (id === 'initialInvestment' && numValue <= 0) {
            error = 'Must be positive';
        } else if (id === 'finalValue' && numValue < 0) {
            error = 'Cannot be negative';
        }
        setErrors(prev => ({ ...prev, [id]: error }));
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setCurrency('USD');
    };

    const hasErrors = Object.values(errors).some(e => e);
    const hasAllInputs = Object.values(inputs).every(v => (v as string).trim() !== '');

    const result = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;

        const initial = parseFloat(inputs.initialInvestment);
        const final = parseFloat(inputs.finalValue);

        if (initial > 0) {
            const roi = ((final - initial) / initial) * 100;
            return {
                value: roi.toFixed(2),
                isProfit: roi >= 0,
            };
        }
        return null;
    }, [inputs, hasErrors, hasAllInputs]);

    useEffect(() => {
        if (result?.value && result.value !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result?.value || null;
    }, [result]);

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-400 mb-1">Currency</label>
                <select id="currency" value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-green-500">
                    {Object.keys(currencies).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
            <InputField id="initialInvestment" label="Initial Investment" unit={currencies[currency]} placeholder="e.g., 10000" value={inputs.initialInvestment} error={errors.initialInvestment} onChange={handleInputChange} />
            <InputField id="finalValue" label="Final Value of Investment" unit={currencies[currency]} placeholder="e.g., 12000" value={inputs.finalValue} error={errors.finalValue} onChange={handleInputChange} />
            
            {result && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Return on Investment (ROI)</p>
                    <p className={`text-5xl font-bold ${result.isProfit ? 'text-green-400' : 'text-red-400'}`}>{result.value}%</p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-green-700 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};