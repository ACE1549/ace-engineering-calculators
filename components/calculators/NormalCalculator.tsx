import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';

const CalculatorButton = ({ onClick, children, className = '' }: { onClick: () => void, children?: React.ReactNode, className?: string }) => (
    <button
        onClick={() => {
            triggerHapticFeedback(30);
            onClick();
        }}
        className={`bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg text-2xl font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`}
    >
        {children}
    </button>
);

export const NormalCalculator: React.FC = () => {
    const [display, setDisplay] = useState('0');
    const [currentValue, setCurrentValue] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForOperand, setWaitingForOperand] = useState(true);

    const inputDigit = (digit: string) => {
        if (waitingForOperand) {
            setDisplay(digit);
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? digit : display + digit);
        }
    };

    const inputDecimal = () => {
        if (waitingForOperand) {
            setDisplay('0.');
            setWaitingForOperand(false);
        } else if (!display.includes('.')) {
            setDisplay(display + '.');
        }
    };

    const clearAll = () => {
        setDisplay('0');
        setCurrentValue(null);
        setOperator(null);
        setWaitingForOperand(true);
    };

    const toggleSign = () => {
        setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display);
    };

    const performOperation = (nextOperator: string) => {
        const inputValue = parseFloat(display);

        if (currentValue === null) {
            setCurrentValue(inputValue);
        } else if (operator) {
            const result = calculate(currentValue, inputValue, operator);
            setCurrentValue(result);
            setDisplay(String(result));
        }

        setWaitingForOperand(true);
        setOperator(nextOperator);
    };

    const calculate = (left: number, right: number, op: string): number => {
        switch (op) {
            case '+': return left + right;
            case '-': return left - right;
            case '×': return left * right;
            case '÷': return left / right;
            default: return right;
        }
    };

    const handleEquals = () => {
        const inputValue = parseFloat(display);
        if (operator && currentValue !== null) {
            const result = calculate(currentValue, inputValue, operator);
            setCurrentValue(result);
            setDisplay(String(result));
            setOperator(null);
            setWaitingForOperand(true);
        }
    };
    
    const handleBackspace = () => {
        if (display.length > 1) {
            setDisplay(display.slice(0, -1));
        } else {
            setDisplay('0');
        }
    };

    return (
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg max-w-sm mx-auto space-y-4">
            <div className="bg-gray-200 dark:bg-gray-900 text-gray-900 dark:text-white text-5xl text-right p-4 rounded-lg break-all">
                {display}
            </div>
            <div className="grid grid-cols-4 gap-2 text-white">
                <CalculatorButton onClick={clearAll} className="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500">AC</CalculatorButton>
                <CalculatorButton onClick={toggleSign} className="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500">±</CalculatorButton>
                <CalculatorButton onClick={handleBackspace} className="bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500">⌫</CalculatorButton>
                <CalculatorButton onClick={() => performOperation('÷')} className="bg-indigo-500 dark:bg-indigo-600 hover:bg-indigo-400 dark:hover:bg-indigo-500 text-white">÷</CalculatorButton>
                
                <CalculatorButton onClick={() => inputDigit('7')}>7</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('8')}>8</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('9')}>9</CalculatorButton>
                <CalculatorButton onClick={() => performOperation('×')} className="bg-indigo-500 dark:bg-indigo-600 hover:bg-indigo-400 dark:hover:bg-indigo-500 text-white">×</CalculatorButton>

                <CalculatorButton onClick={() => inputDigit('4')}>4</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('5')}>5</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('6')}>6</CalculatorButton>
                <CalculatorButton onClick={() => performOperation('-')} className="bg-indigo-500 dark:bg-indigo-600 hover:bg-indigo-400 dark:hover:bg-indigo-500 text-white">-</CalculatorButton>

                <CalculatorButton onClick={() => inputDigit('1')}>1</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('2')}>2</CalculatorButton>
                <CalculatorButton onClick={() => inputDigit('3')}>3</CalculatorButton>
                <CalculatorButton onClick={() => performOperation('+')} className="bg-indigo-500 dark:bg-indigo-600 hover:bg-indigo-400 dark:hover:bg-indigo-500 text-white">+</CalculatorButton>

                <CalculatorButton onClick={() => inputDigit('0')} className="col-span-2">0</CalculatorButton>
                <CalculatorButton onClick={inputDecimal}>.</CalculatorButton>
                <CalculatorButton onClick={handleEquals} className="bg-indigo-500 dark:bg-indigo-600 hover:bg-indigo-400 dark:hover:bg-indigo-500 text-white">=</CalculatorButton>
            </div>
        </div>
    );
};