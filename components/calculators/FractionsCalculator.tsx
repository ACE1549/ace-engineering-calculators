import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

// Greatest Common Divisor function for simplifying fractions
const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
};

const FractionInput: React.FC<{
    num: string;
    den: string;
    onNumChange: (val: string) => void;
    onDenChange: (val: string) => void;
    label: string;
    numError?: string;
    denError?: string;
}> = ({ num, den, onNumChange, onDenChange, label, numError, denError }) => (
    <div className="flex flex-col items-center">
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <input
            type="number"
            value={num}
            onChange={(e) => onNumChange(e.target.value)}
            className={`w-24 bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-white text-center focus:ring-2 focus:ring-lime-500 ${numError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
            aria-label={`${label} numerator`}
        />
        <p className="text-red-400 text-xs mt-1 h-4">{numError || ''}</p>
        <div className="h-1 w-24 bg-gray-500 my-1" />
        <input
            type="number"
            value={den}
            onChange={(e) => onDenChange(e.target.value)}
            className={`w-24 bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-white text-center focus:ring-2 focus:ring-lime-500 ${denError ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`}
            aria-label={`${label} denominator`}
        />
        <p className="text-red-400 text-xs mt-1 h-4">{denError || ''}</p>
    </div>
);

export const FractionsCalculator: React.FC = () => {
    const [num1, setNum1] = useState('1');
    const [den1, setDen1] = useState('2');
    const [num2, setNum2] = useState('1');
    const [den2, setDen2] = useState('3');
    const [result, setResult] = useState<string | null>(null);
    const [errors, setErrors] = useState({ num1: '', den1: '', num2: '', den2: '' });

    const handleInputChange = (field: 'num1' | 'den1' | 'num2' | 'den2', value: string) => {
        if (field === 'num1') setNum1(value);
        else if (field === 'den1') setDen1(value);
        else if (field === 'num2') setNum2(value);
        else if (field === 'den2') setDen2(value);
        
        let error = '';
        if (value.trim() !== '' && value.trim() !== '-') {
            const n = Number(value);
            if (!Number.isInteger(n)) {
                error = 'Must be integer.';
            } else if (field.startsWith('den') && n <= 0) {
                error = 'Must be positive.';
            }
        }
        setErrors(prev => ({ ...prev, [field]: error }));
    };

    const handleCalculate = (op: 'add' | 'subtract' | 'multiply' | 'divide') => {
        triggerHapticFeedback(50);

        if (Object.values(errors).some(e => e)) {
             setResult('Please fix the errors before calculating.');
            return;
        }

        const n1 = parseInt(num1, 10);
        const d1 = parseInt(den1, 10);
        const n2 = parseInt(num2, 10);
        const d2 = parseInt(den2, 10);

        if ([n1, d1, n2, d2].some(isNaN)) {
            setResult('Invalid input. All fields are required.');
            return;
        }
        if (d1 <= 0 || d2 <= 0) {
            setResult('Denominators must be positive integers.');
            return;
        }

        let resNum: number;
        let resDen: number;

        switch (op) {
            case 'add':
                resNum = n1 * d2 + n2 * d1;
                resDen = d1 * d2;
                break;
            case 'subtract':
                resNum = n1 * d2 - n2 * d1;
                resDen = d1 * d2;
                break;
            case 'multiply':
                resNum = n1 * n2;
                resDen = d1 * d2;
                break;
            case 'divide':
                if (n2 === 0) {
                    setResult('Cannot divide by a zero fraction.');
                    return;
                }
                resNum = n1 * d2;
                resDen = d1 * n2;
                break;
        }

        if (resDen === 0) {
             setResult('Result has a zero denominator.');
             return;
        }

        const commonDivisor = gcd(Math.abs(resNum), Math.abs(resDen));
        let simplifiedNum = resNum / commonDivisor;
        let simplifiedDen = resDen / commonDivisor;

        if (simplifiedDen < 0) {
            simplifiedNum = -simplifiedNum;
            simplifiedDen = -simplifiedDen;
        }

        const resultFraction = simplifiedDen === 1 ? `${simplifiedNum}` : `${simplifiedNum} / ${simplifiedDen}`;
        const decimalValue = (resNum / resDen).toFixed(4);

        setResult(`${resultFraction} ≈ ${decimalValue}`);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setNum1('1');
        setDen1('2');
        setNum2('1');
        setDen2('3');
        setResult(null);
        setErrors({ num1: '', den1: '', num2: '', den2: '' });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-start justify-center space-x-8">
                <FractionInput
                    label="Fraction A"
                    num={num1}
                    den={den1}
                    onNumChange={(val) => handleInputChange('num1', val)}
                    onDenChange={(val) => handleInputChange('den1', val)}
                    numError={errors.num1}
                    denError={errors.den1}
                />
                <FractionInput
                    label="Fraction B"
                    num={num2}
                    den={den2}
                    onNumChange={(val) => handleInputChange('num2', val)}
                    onDenChange={(val) => handleInputChange('den2', val)}
                    numError={errors.num2}
                    denError={errors.den2}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <button onClick={() => handleCalculate('add')} className="bg-lime-600 hover:bg-lime-500 text-white font-bold py-2 px-4 rounded-lg">Add (+)</button>
                <button onClick={() => handleCalculate('subtract')} className="bg-lime-700 hover:bg-lime-600 text-white font-bold py-2 px-4 rounded-lg">Subtract (-)</button>
                <button onClick={() => handleCalculate('multiply')} className="bg-lime-600 hover:bg-lime-500 text-white font-bold py-2 px-4 rounded-lg">Multiply (×)</button>
                <button onClick={() => handleCalculate('divide')} className="bg-lime-700 hover:bg-lime-600 text-white font-bold py-2 px-4 rounded-lg">Divide (÷)</button>
            </div>
            <div className="flex justify-end">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 text-white py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /><span>Reset</span></button>
            </div>
            {result && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg text-center">
                    <p className="text-gray-600 dark:text-gray-400">Result</p>
                    <p className="text-2xl font-bold text-lime-600 dark:text-lime-300 font-mono">{result}</p>
                </div>
            )}
        </div>
    );
};
