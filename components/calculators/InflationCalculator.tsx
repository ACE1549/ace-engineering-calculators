import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    initialAmount: '1000',
    inflationRate: '3',
    years: '10',
};

const initialErrors = {
    initialAmount: '',
    inflationRate: '',
    years: '',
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
            <input
                type="number"
                id={id}
                value={value}
                onChange={onChange}
                className={`w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500'}`}
                min="0"
                placeholder={placeholder}
            />
            {unit && <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>}
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const InflationCalculator: React.FC = () => {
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
        } else if (id === 'initialAmount' && numValue <= 0) {
            error = 'Must be positive';
        } else if (id === 'inflationRate' && numValue < 0) {
            error = 'Cannot be negative';
        } else if (id === 'years' && (numValue <= 0 || !Number.isInteger(numValue))) {
            error = 'Must be a positive integer';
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

        const pv = parseFloat(inputs.initialAmount);
        const r = parseFloat(inputs.inflationRate) / 100;
        const t = parseInt(inputs.years, 10);

        if (pv > 0 && r >= 0 && t > 0) {
            const fv = pv * Math.pow(1 + r, t);
            const purchasingPowerLost = fv - pv;
            return {
                futureValue: fv,
                purchasingPowerLost,
            };
        }
        return null;
    }, [inputs, hasErrors, hasAllInputs]);

    useEffect(() => {
        if (result?.futureValue && result.futureValue.toString() !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result?.futureValue.toString() || null;
    }, [result]);

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-400 mb-1">Currency</label>
                <select id="currency" value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-green-500">
                    {Object.keys(currencies).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
            <InputField id="initialAmount" label="Initial Amount" unit={currencies[currency]} placeholder="e.g., 1000" value={inputs.initialAmount} error={errors.initialAmount} onChange={handleInputChange} />
            <InputField id="inflationRate" label="Annual Inflation Rate" unit="%" placeholder="e.g., 3" value={inputs.inflationRate} error={errors.inflationRate} onChange={handleInputChange} />
            <InputField id="years" label="Number of Years" unit="Yrs" placeholder="e.g., 10" value={inputs.years} error={errors.years} onChange={handleInputChange}/>
            
            {result && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center space-y-4">
                    <div>
                        <p className="text-gray-400">Value of Money After Inflation (Future Value)</p>
                        <p className="text-3xl font-bold text-green-400">{currencies[currency]} {result.futureValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                     <div>
                        <p className="text-gray-400">Purchasing Power Lost</p>
                        <p className="text-xl font-semibold text-red-400">{currencies[currency]} {result.purchasingPowerLost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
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