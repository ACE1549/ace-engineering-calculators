import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const initialInputs = {
    currentAge: '30',
    retirementAge: '65',
    currentSavings: '50000',
    monthlyContribution: '500',
    preRetirementReturn: '7',
    postRetirementReturn: '4',
    monthlyIncome: '4000',
    lifeExpectancy: '90',
};

const initialErrors = {
    currentAge: '',
    retirementAge: '',
    currentSavings: '',
    monthlyContribution: '',
    preRetirementReturn: '',
    postRetirementReturn: '',
    monthlyIncome: '',
    lifeExpectancy: '',
};

const currencies: { [key: string]: string } = {
    USD: '$', EUR: '€', GBP: '£', INR: '₹', PKR: 'Rs.', CAD: 'C$', AUD: 'A$',
};

const InputField: React.FC<{
    id: keyof typeof initialInputs;
    label: string;
    unit?: string;
    isCurrency?: boolean;
    value: string;
    error?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, unit, isCurrency, value, error, onChange }) => (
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
            />
            {!isCurrency && unit && <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{unit}</span>}
        </div>
        {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
    </div>
);

export const RetirementCalculator: React.FC = () => {
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [currency, setCurrency] = useState('USD');
    const previousResultRef = useRef<string | null>(null);

    const validateAndSet = (id: keyof typeof initialInputs, value: string) => {
        const newInputs = { ...inputs, [id]: value };
        setInputs(newInputs);

        let newErrors = { ...errors };
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue < 0)) {
            newErrors[id] = 'Must be a non-negative number';
        } else {
            newErrors[id] = '';
        }

        const currentAge = parseFloat(newInputs.currentAge);
        const retirementAge = parseFloat(newInputs.retirementAge);
        const lifeExpectancy = parseFloat(newInputs.lifeExpectancy);

        if (!isNaN(currentAge) && !isNaN(retirementAge) && retirementAge <= currentAge) {
            newErrors.retirementAge = 'Must be greater than current age.';
        } else if (newErrors.retirementAge === 'Must be greater than current age.'){
             newErrors.retirementAge = '';
        }

        if (!isNaN(retirementAge) && !isNaN(lifeExpectancy) && lifeExpectancy <= retirementAge) {
            newErrors.lifeExpectancy = 'Must be greater than retirement age.';
        } else if(newErrors.lifeExpectancy === 'Must be greater than retirement age.'){
            newErrors.lifeExpectancy = '';
        }

        setErrors(newErrors);
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        validateAndSet(e.target.id as keyof typeof initialInputs, e.target.value);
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

        const currentAge = parseInt(inputs.currentAge, 10);
        const retirementAge = parseInt(inputs.retirementAge, 10);
        const currentSavings = parseFloat(inputs.currentSavings);
        const monthlyContribution = parseFloat(inputs.monthlyContribution);
        const preRetirementReturn = parseFloat(inputs.preRetirementReturn) / 100;
        const postRetirementReturn = parseFloat(inputs.postRetirementReturn) / 100;
        const monthlyIncome = parseFloat(inputs.monthlyIncome);
        const lifeExpectancy = parseInt(inputs.lifeExpectancy, 10);

        // --- Calculate Projected Nest Egg ---
        const yearsToRetirement = retirementAge - currentAge;
        const monthsToRetirement = yearsToRetirement * 12;
        const monthlyPreReturn = preRetirementReturn / 12;
        
        const fvOfCurrentSavings = currentSavings * Math.pow(1 + monthlyPreReturn, monthsToRetirement);
        const fvOfContributions = monthlyContribution * ((Math.pow(1 + monthlyPreReturn, monthsToRetirement) - 1) / monthlyPreReturn);
        const projectedNestEgg = fvOfCurrentSavings + fvOfContributions;

        // --- Calculate Required Nest Egg ---
        const yearsInRetirement = lifeExpectancy - retirementAge;
        const monthsInRetirement = yearsInRetirement * 12;
        const monthlyPostReturn = postRetirementReturn / 12;

        let requiredNestEgg;
        if (monthlyPostReturn > 0) {
            requiredNestEgg = (monthlyIncome * (1 - Math.pow(1 + monthlyPostReturn, -monthsInRetirement))) / monthlyPostReturn;
        } else { // Handle 0% return case
            requiredNestEgg = monthlyIncome * monthsInRetirement;
        }

        const surplusOrShortfall = projectedNestEgg - requiredNestEgg;
        
        return {
            projectedNestEgg,
            requiredNestEgg,
            surplusOrShortfall,
        };
    }, [inputs, hasErrors, hasAllInputs]);
    
    useEffect(() => {
        if (result?.projectedNestEgg && result.projectedNestEgg.toString() !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result?.projectedNestEgg.toString() || null;
    }, [result]);

    const ResultRow: React.FC<{label: string; value: number}> = ({label, value}) => (
        <div className="flex justify-between items-center">
            <span className="text-gray-400">{label}</span>
            <span className="font-semibold text-green-200">{currencies[currency]} {value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
        </div>
    );

    return (
        <div className="space-y-6">
            <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-400 mb-1">Currency</label>
                <select id="currency" value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-green-500">
                    {Object.keys(currencies).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InputField id="currentAge" label="Current Age" unit="Yrs" value={inputs.currentAge} error={errors.currentAge} onChange={handleInputChange} />
                <InputField id="retirementAge" label="Retirement Age" unit="Yrs" value={inputs.retirementAge} error={errors.retirementAge} onChange={handleInputChange}/>
                <InputField id="currentSavings" label="Current Savings" isCurrency unit={currencies[currency]} value={inputs.currentSavings} error={errors.currentSavings} onChange={handleInputChange} />
                <InputField id="monthlyContribution" label="Monthly Contribution" isCurrency unit={currencies[currency]} value={inputs.monthlyContribution} error={errors.monthlyContribution} onChange={handleInputChange} />
                <InputField id="preRetirementReturn" label="Annual Return (Pre-Retire)" unit="%" value={inputs.preRetirementReturn} error={errors.preRetirementReturn} onChange={handleInputChange} />
                <InputField id="postRetirementReturn" label="Annual Return (Post-Retire)" unit="%" value={inputs.postRetirementReturn} error={errors.postRetirementReturn} onChange={handleInputChange} />
                <InputField id="monthlyIncome" label="Desired Monthly Income" isCurrency unit={currencies[currency]} value={inputs.monthlyIncome} error={errors.monthlyIncome} onChange={handleInputChange} />
                <InputField id="lifeExpectancy" label="Life Expectancy" unit="Yrs" value={inputs.lifeExpectancy} error={errors.lifeExpectancy} onChange={handleInputChange}/>
            </div>
            
            {result && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 space-y-4">
                    <div className="text-center">
                        <p className="text-gray-400">Retirement Surplus / Shortfall</p>
                        <p className={`text-5xl font-bold ${result.surplusOrShortfall >= 0 ? 'text-green-400' : 'text-red-400'}`}>{currencies[currency]} {result.surplusOrShortfall.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                    </div>
                    <div className="space-y-2 pt-4 border-t border-gray-700">
                        <ResultRow label="Projected Nest Egg:" value={result.projectedNestEgg} />
                        <ResultRow label="Required Nest Egg:" value={result.requiredNestEgg} />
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