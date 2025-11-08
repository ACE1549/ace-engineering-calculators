import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

export const MultiplicationDivisionCalculator: React.FC = () => {
    const [num1, setNum1] = useState('123');
    const [num2, setNum2] = useState('45');
    const [result, setResult] = useState<string | null>(null);
    const [operation, setOperation] = useState<'multiply' | 'divide' | null>(null);
    const [errors, setErrors] = useState({ num1: '', num2: '' });

    const handleInputChange = (field: 'num1' | 'num2', value: string) => {
        if (field === 'num1') setNum1(value);
        else setNum2(value);

        if (value.trim() !== '' && value.trim() !== '-' && isNaN(parseFloat(value))) {
            setErrors(p => ({ ...p, [field]: 'Invalid number' }));
        } else {
            setErrors(p => ({ ...p, [field]: '' }));
        }
    };

    const handleCalculate = (op: 'multiply' | 'divide') => {
        triggerHapticFeedback(50);
        setOperation(op);
        
        if (errors.num1 || errors.num2 || num1.trim() === '' || num2.trim() === '') {
            setResult('Invalid or missing input.');
            return;
        }

        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (isNaN(n1) || isNaN(n2)) {
            setResult('Invalid input');
            return;
        }

        let res: number;
        let opSymbol: string;

        if (op === 'multiply') {
            res = n1 * n2;
            opSymbol = '×';
        } else {
            if (n2 === 0) {
                setResult('Cannot divide by zero.');
                return;
            }
            res = n1 / n2;
            opSymbol = '÷';
        }

        setResult(`${n1} ${opSymbol} ${n2} = ${res}`);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setNum1('123');
        setNum2('45');
        setResult(null);
        setOperation(null);
        setErrors({ num1: '', num2: '' });
    };

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="num1" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{operation === 'divide' ? 'Dividend' : 'Number 1'}</label>
                <input type="number" id="num1" value={num1} onChange={(e) => handleInputChange('num1', e.target.value)} className={`w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-white focus:ring-2 focus:ring-lime-500 ${errors.num1 ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} />
                 {errors.num1 && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.num1}</p>}
            </div>
            <div>
                <label htmlFor="num2" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{operation === 'divide' ? 'Divisor' : 'Number 2'}</label>
                <input type="number" id="num2" value={num2} onChange={(e) => handleInputChange('num2', e.target.value)} className={`w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-white focus:ring-2 focus:ring-lime-500 ${errors.num2 ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'}`} />
                 {errors.num2 && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.num2}</p>}
            </div>
            <div className="flex space-x-4">
                <button onClick={() => handleCalculate('multiply')} className="w-full bg-lime-600 hover:bg-lime-500 text-white font-bold py-2 px-4 rounded-lg">Multiply (×)</button>
                <button onClick={() => handleCalculate('divide')} className="w-full bg-lime-700 hover:bg-lime-600 text-white font-bold py-2 px-4 rounded-lg">Divide (÷)</button>
            </div>
            <div className="flex justify-end">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-white py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /><span>Reset</span></button>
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
