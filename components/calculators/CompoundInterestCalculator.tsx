import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    principal: '',
    rate: '',
    times: '12',
    years: '',
};

const initialErrors = {
    principal: '',
    rate: '',
    years: '',
};

const currencies: { [key: string]: string } = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹',
    PKR: 'Rs.',
    CAD: 'C$',
    AUD: 'A$',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    unit?: string;
    placeholder?: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}> = ({ id, label, unit, placeholder, value, error, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{label}</label>
        <div className="flex">
            <input
                type="number"
                id={id}
                value={value}
                onChange={onChange}
                className={`w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-green-500'}`}
                min="0"
                placeholder={placeholder}
            />
            {unit && <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 text-sm">{unit}</span>}
        </div>
        {error && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const CompoundInterestCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [currency, setCurrency] = useState('USD');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setInputs(prev => ({ ...prev, [id]: value }));

        if (id !== 'times') {
            const numValue = parseFloat(value);
            let error = '';
            if (value.trim() !== '' && isNaN(numValue)) {
                error = 'Invalid number';
            } else if (id === 'principal' && numValue <= 0) {
                error = 'Must be positive';
            } else if (id === 'rate' && numValue < 0) {
                error = 'Cannot be negative';
            } else if (id === 'years' && numValue <= 0) {
                error = 'Must be positive';
            }
            setErrors(prev => ({ ...prev, [id]: error }));
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setCurrency('USD');
    };

    const hasErrors = Object.values(errors).some(e => e);

    const result = useMemo(() => {
        if (hasErrors) return null;

        const P = parseFloat(inputs.principal);
        const r = parseFloat(inputs.rate) / 100;
        const n = parseInt(inputs.times, 10);
        const t = parseFloat(inputs.years);

        if (P > 0 && r >= 0 && n > 0 && t > 0) {
            const amount = P * Math.pow(1 + r / n, n * t);
            const totalInterest = amount - P;
            return {
                futureValue: amount,
                totalInterest: totalInterest,
            };
        }
        return null;
    }, [inputs, hasErrors]);

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Currency</label>
                <select id="currency" value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500">
                    {Object.keys(currencies).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>
            <InputField id="principal" label="Principal Amount" unit={currencies[currency]} placeholder="e.g., 100000" value={inputs.principal} error={errors.principal} onChange={handleInputChange} />
            <InputField id="rate" label="Annual Interest Rate" unit="%" placeholder="e.g., 5" value={inputs.rate} error={errors.rate} onChange={handleInputChange} />
            <div>
                <label htmlFor="times" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Compounds per Year</label>
                <select id="times" value={inputs.times} onChange={handleInputChange} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500">
                    <option value="1">Annually</option>
                    <option value="2">Semi-Annually</option>
                    <option value="4">Quarterly</option>
                    <option value="12">Monthly</option>
                    <option value="365">Daily</option>
                </select>
            </div>
            <InputField id="years" label="Number of Years" unit="Yrs" placeholder="e.g., 10" value={inputs.years} error={errors.years} onChange={handleInputChange}/>

            {result && (
                 <>
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4 text-center space-y-2">
                        <div>
                            <p className="text-gray-600 dark:text-gray-400">Future Value</p>
                            <p className="text-3xl font-bold text-green-600 dark:text-green-400">{currencies[currency]} {result.futureValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                        <div>
                            <p className="text-gray-600 dark:text-gray-400">Total Interest Earned</p>
                            <p className="text-xl font-semibold text-green-500 dark:text-green-300">{currencies[currency]} {result.totalInterest.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                    </div>
                </>
            )}
            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-green-600 hover:bg-green-500 dark:bg-green-700 dark:hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};