import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';

const SciButton = ({ onClick, children, className = '' }: { onClick: () => void, children?: React.ReactNode, className?: string }) => (
    <button
        onClick={() => {
            triggerHapticFeedback(30);
            onClick();
        }}
        className={`bg-gray-200 text-gray-800 dark:bg-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 rounded-md text-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 p-3 ${className}`}
    >
        {children}
    </button>
);

// A simple, safer evaluation function
const evaluateExpression = (expr: string, isDeg: boolean): string => {
    try {
        const factorial = (n: number): number => {
            if (n < 0) return NaN;
            if (n === 0) return 1;
            let result = 1;
            for (let i = n; i > 0; i--) {
                result *= i;
            }
            return result;
        };

        let sanitized = expr
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**')
            .replace(/√\(/g, 'Math.sqrt(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(');

        // Handle trig functions with DEG/RAD conversion
        const trigFuncs = ['sin', 'cos', 'tan'];
        trigFuncs.forEach(func => {
            const regex = new RegExp(`${func}\\(`, 'g');
            const replacement = isDeg 
                ? `Math.${func}(Math.PI / 180 * `
                : `Math.${func}(`;
            sanitized = sanitized.replace(regex, replacement);
        });
        
        // Handle factorial
        sanitized = sanitized.replace(/(\d+)!/g, (_, num) => `factorial(${num})`);

        // Check for invalid characters
        if (/[^0-9\s()+\-*/.,!MathPIEsqrtlog10logcossintanfactorial]/.test(sanitized)) {
            return "Error: Invalid Chars";
        }
        
        // Using Function constructor for safer evaluation
        const calculate = new Function('factorial', `return ${sanitized}`);
        const result = calculate(factorial);

        if (typeof result !== 'number' || !isFinite(result)) {
            return "Error";
        }

        return String(Number(result.toPrecision(15)));

    } catch (error) {
        return "Error";
    }
};

export const ScientificCalculator: React.FC = () => {
    const [expression, setExpression] = useState('');
    const [result, setResult] = useState('0');
    const [isDeg, setIsDeg] = useState(true);

    const handleInput = (input: string) => {
        setExpression(prev => prev + input);
    };

    const handleFunction = (func: string) => {
        setExpression(prev => prev + `${func}(`);
    };

    const clearAll = () => {
        setExpression('');
        setResult('0');
    };

    const backspace = () => {
        setExpression(prev => prev.slice(0, -1));
    };

    const calculate = () => {
        if (expression.trim() === '') return;
        const finalResult = evaluateExpression(expression, isDeg);
        setResult(finalResult);
    };

    return (
        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg max-w-md mx-auto space-y-4">
            <div className="bg-gray-200 dark:bg-gray-900 p-4 rounded-lg space-y-1">
                <div className="text-gray-500 dark:text-gray-400 text-2xl text-right h-10 break-all overflow-x-auto">{expression || ' '}</div>
                <div className="text-gray-900 dark:text-white text-5xl text-right h-14 break-all">{result}</div>
            </div>
            <div className="grid grid-cols-5 gap-2">
                <SciButton onClick={() => handleFunction('√')}>√</SciButton>
                <SciButton onClick={() => handleInput('^')}>xʸ</SciButton>
                <SciButton onClick={() => handleFunction('sin')}>sin</SciButton>
                <SciButton onClick={() => handleFunction('cos')}>cos</SciButton>
                <SciButton onClick={() => handleFunction('tan')}>tan</SciButton>

                <SciButton onClick={() => handleInput('!')}>x!</SciButton>
                <SciButton onClick={() => handleInput('(')}>(</SciButton>
                <SciButton onClick={() => handleInput(')')}>)</SciButton>
                <SciButton onClick={() => handleFunction('log')}>log</SciButton>
                <SciButton onClick={() => handleFunction('ln')}>ln</SciButton>
                
                <SciButton onClick={() => handleInput('7')}>7</SciButton>
                <SciButton onClick={() => handleInput('8')}>8</SciButton>
                <SciButton onClick={() => handleInput('9')}>9</SciButton>
                <SciButton onClick={backspace} className="bg-gray-300 dark:bg-gray-600">⌫</SciButton>
                <SciButton onClick={clearAll} className="bg-gray-300 dark:bg-gray-600">AC</SciButton>
                
                <SciButton onClick={() => handleInput('4')}>4</SciButton>
                <SciButton onClick={() => handleInput('5')}>5</SciButton>
                <SciButton onClick={() => handleInput('6')}>6</SciButton>
                <SciButton onClick={() => handleInput('×')} className="bg-indigo-500 dark:bg-indigo-600 text-white">×</SciButton>
                <SciButton onClick={() => handleInput('÷')} className="bg-indigo-500 dark:bg-indigo-600 text-white">÷</SciButton>
                
                <SciButton onClick={() => handleInput('1')}>1</SciButton>
                <SciButton onClick={() => handleInput('2')}>2</SciButton>
                <SciButton onClick={() => handleInput('3')}>3</SciButton>
                <SciButton onClick={() => handleInput('+')} className="bg-indigo-500 dark:bg-indigo-600 text-white">+</SciButton>
                <SciButton onClick={() => handleInput('-')} className="bg-indigo-500 dark:bg-indigo-600 text-white">-</SciButton>
                
                <SciButton onClick={() => handleInput('0')}>0</SciButton>
                <SciButton onClick={() => handleInput('.')}>.</SciButton>
                <SciButton onClick={() => handleInput('π')}>π</SciButton>
                <SciButton onClick={() => handleInput('e')}>e</SciButton>
                <SciButton onClick={calculate} className="bg-indigo-500 dark:bg-indigo-600 text-white">=</SciButton>

                 <SciButton onClick={() => setIsDeg(!isDeg)} className="col-span-5 bg-gray-300 dark:bg-gray-600">
                    Mode: {isDeg ? 'DEG' : 'RAD'}
                </SciButton>
            </div>
        </div>
    );
};