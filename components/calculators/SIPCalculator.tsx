import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    monthlyInvestment: '5000',
    returnRate: '12',
    years: '10',
};

const initialErrors = {
    monthlyInvestment: '',
    returnRate: '',
    years: '',
};

const currencies: { [key: string]: string } = {
    USD: '$', EUR: '€', GBP: '£', INR: '₹', PKR: 'Rs.', CAD: 'C$', AUD: 'A$',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    unit?: string;
    isCurrency?: boolean;
    placeholder?: string;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, unit, isCurrency, placeholder, value, error, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <div className="flex">
            {isCurrency && <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>}
            <input
                type="number"
                id={id}
                value={value}
                onChange={onChange}
                className={`w-full bg-gray-700 p-2 text-white focus:ring-2 ${isCurrency ? 'border-t border-b border-r rounded-r-md' : 'border rounded-md'} ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-green-500'}`}
                min="0"
                placeholder={placeholder}
            />
            {!isCurrency && unit && <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>}
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const SIPCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [currency, setCurrency] = useState('USD');
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: keyof typeof initialInputs, value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        let error = '';
        if (value.trim() !== '' && (isNaN(numValue) || numValue < 0)) {
            error = 'Must be a non-negative number';
        } else if (value.trim() !== '' && numValue <= 0) {
             error = 'Must be positive';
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

        const P = parseFloat(inputs.monthlyInvestment);
        const annualRate = parseFloat(inputs.returnRate);
        const t = parseFloat(inputs.years);

        const n = t * 12; // number of months
        const i = annualRate / 12 / 100; // monthly interest rate

        if (P > 0 && annualRate >= 0 && t > 0) {
            const futureValue = P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
            const totalInvested = P * n;
            const interestEarned = futureValue - totalInvested;
            
            return {
                futureValue,
                totalInvested,
                interestEarned,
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
            <InputField id="monthlyInvestment" label="Monthly Investment" isCurrency unit={currencies[currency]} placeholder="e.g., 5000" value={inputs.monthlyInvestment} error={errors.monthlyInvestment} onChange={handleInputChange} />
            <InputField id="returnRate" label="Expected Annual Return" unit="%" placeholder="e.g., 12" value={inputs.returnRate} error={errors.returnRate} onChange={handleInputChange} />
            <InputField id="years" label="Investment Duration" unit="Yrs" placeholder="e.g., 10" value={inputs.years} error={errors.years} onChange={handleInputChange}/>
            
            {result && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 space-y-4">
                    <div className="text-center">
                        <p className="text-gray-400">Future Value (Maturity Amount)</p>
                        <p className="text-4xl font-bold text-green-400">{currencies[currency]} {result.futureValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                    <div className="flex justify-around text-center">
                        <div>
                            <p className="text-gray-400">Total Invested</p>
                            <p className="text-xl font-semibold text-green-200">{currencies[currency]} {result.totalInvested.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
                        <div>
                            <p className="text-gray-400">Interest Earned</p>
                            <p className="text-xl font-semibold text-green-300">{currencies[currency]} {result.interestEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                        </div>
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