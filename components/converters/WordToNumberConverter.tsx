import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SwapIcon } from '../icons/SwapIcon';

// --- Word to Number Logic ---
const smallNumbers: { [key: string]: number } = {
    'zero': 0, 'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
    'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
    'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
    'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19
};
const tensW2N: { [key: string]: number } = {
    'twenty': 20, 'thirty': 30, 'forty': 40, 'fifty': 50,
    'sixty': 60, 'seventy': 70, 'eighty': 80, 'ninety': 90
};
const largeScales: { [key: string]: number } = {
    'thousand': 1000, 'million': 1000000, 'billion': 1000000000, 
    'trillion': 1000000000000, 'quadrillion': 1000000000000000, 'quintillion': 1000000000000000000
};

const wordToNumber = (text: string): number | string => {
    if (!text.trim()) return '';
    const words = text.toLowerCase().replace(/ and /g, ' ').replace(/[\s-]+/g, ' ').split(' ').filter(Boolean);
    if (words.length === 1 && smallNumbers[words[0]] !== undefined) return smallNumbers[words[0]];

    let total = 0;
    let groupValue = 0;

    for (const word of words) {
        if (smallNumbers[word] !== undefined) groupValue += smallNumbers[word];
        else if (tensW2N[word] !== undefined) groupValue += tensW2N[word];
        else if (word === 'hundred') {
            if (groupValue === 0) groupValue = 1;
            groupValue *= 100;
        } else if (largeScales[word] !== undefined) {
            if (groupValue === 0) groupValue = 1;
            total += groupValue * largeScales[word];
            groupValue = 0;
        } else return `Invalid word: "${word}"`;
    }
    return total + groupValue;
};

// --- Number to Word Logic ---
const ones: string[] = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
const teens: string[] = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const tensN2W: string[] = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const scales: string[] = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion'];

const numberToWords = (num: number): string => {
    if (num === 0) return 'zero';
    if (num > Number.MAX_SAFE_INTEGER) return "Number is too large.";

    const convertGroup = (n: number): string => {
        let result: string[] = [];
        if (n >= 100) {
            result.push(ones[Math.floor(n / 100)], 'hundred');
            n %= 100;
        }
        if (n >= 20) {
            const ten = tensN2W[Math.floor(n / 10)];
            const one = ones[n % 10];
            result.push(ten + (one ? '-' + one : ''));
        } else if (n >= 10) {
            result.push(teens[n - 10]);
        } else if (n > 0) {
            result.push(ones[n]);
        }
        return result.join(' ');
    };

    if (num < 1000) return convertGroup(num);
    let words: string[] = [];
    let scaleIndex = 0;
    while (num > 0) {
        if (num % 1000 !== 0) {
            words.unshift(convertGroup(num % 1000) + (scales[scaleIndex] ? ' ' + scales[scaleIndex] : ''));
        }
        num = Math.floor(num / 1000);
        scaleIndex++;
    }
    return words.join(' ');
};

export const NumberWordConverter: React.FC = () => {
    const [numberValue, setNumberValue] = useState('123');
    const [wordValue, setWordValue] = useState('one hundred twenty-three');
    const [error, setError] = useState('');
    
    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setNumberValue(val);
        const num = parseInt(val, 10);
        if (val.trim() === '') {
            setWordValue('');
            setError('');
        } else if (isNaN(num) || !Number.isInteger(parseFloat(val))) {
            setError('Please enter a valid integer.');
        } else if (num < 0) {
            setError('Negative numbers are not supported.');
        } else {
            setError('');
            setWordValue(numberToWords(num));
        }
        triggerHapticFeedback(30);
    };

    const handleWordChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setWordValue(val);
        const result = wordToNumber(val);
        if (val.trim() === '') {
            setNumberValue('');
            setError('');
        } else if (typeof result === 'number') {
            setNumberValue(String(result));
            setError('');
        } else {
            setError(result);
        }
        triggerHapticFeedback(30);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setNumberValue('');
        setWordValue('');
        setError('');
    };
    
    const inputClass = `w-full bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-rose-500'}`;

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="numberInput" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Number</label>
                <input
                    type="number"
                    id="numberInput"
                    value={numberValue}
                    onChange={handleNumberChange}
                    className={inputClass}
                    placeholder="e.g., 2024"
                    aria-label="Number input"
                />
            </div>
            <div className="flex items-center justify-center my-2 text-gray-400">
                <SwapIcon className="h-6 w-6" />
            </div>
            <div>
                <label htmlFor="wordInput" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Words</label>
                <textarea
                    id="wordInput"
                    value={wordValue}
                    onChange={handleWordChange}
                    className={`${inputClass} h-24 capitalize`}
                    placeholder="e.g., two thousand twenty-four"
                    aria-label="Words input"
                />
            </div>
            {error && <p className="text-red-500 dark:text-red-400 text-sm mt-1 text-center">{error}</p>}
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