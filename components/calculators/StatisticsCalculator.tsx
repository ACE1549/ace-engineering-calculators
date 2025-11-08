import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const calculateStats = (numbers: number[]) => {
    if (numbers.length === 0) return null;
    const n = numbers.length;
    
    // Mean
    const sum = numbers.reduce((a, b) => a + b, 0);
    const mean = sum / n;
    
    // Median
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(n / 2);
    const median = n % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    
    // Mode
    const frequency: { [key: number]: number } = {};
    let maxFreq = 0;
    numbers.forEach(num => {
        frequency[num] = (frequency[num] || 0) + 1;
        if (frequency[num] > maxFreq) {
            maxFreq = frequency[num];
        }
    });
    const modes = Object.keys(frequency).filter(key => frequency[Number(key)] === maxFreq).map(Number);

    // Variance & Standard Deviation
    const variance = numbers.reduce((acc, num) => acc + Math.pow(num - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);

    return { mean, median, modes, variance, stdDev, count: n };
};

export const StatisticsCalculator: React.FC = () => {
    const [input, setInput] = useState('1, 2, 2, 3, 4, 5, 5, 6, 7, 8');
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setInput('');
    };

    const stats = useMemo(() => {
        const numbers = input.split(/[\s,]+/).filter(Boolean).map(Number).filter(n => !isNaN(n));
        return calculateStats(numbers);
    }, [input]);

    const ResultDisplay: React.FC<{ label: string; value: string }> = ({ label, value }) => (
        <div className="flex justify-between items-baseline py-2 border-b border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-400">{label}:</p>
            <p className="text-xl font-bold text-lime-600 dark:text-lime-300">{value}</p>
        </div>
    );

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="numbers" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Enter numbers (comma or space separated)</label>
                <textarea
                    id="numbers"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white h-24 focus:ring-2 focus:ring-lime-500"
                    placeholder="e.g., 1, 2, 3, 4, 5"
                />
            </div>

            {stats && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                    <ResultDisplay label="Count" value={stats.count.toString()} />
                    <ResultDisplay label="Mean" value={stats.mean.toFixed(4)} />
                    <ResultDisplay label="Median" value={stats.median.toFixed(4)} />
                    <ResultDisplay label="Mode(s)" value={stats.modes.join(', ')} />
                    <ResultDisplay label="Variance" value={stats.variance.toFixed(4)} />
                    <ResultDisplay label="Standard Deviation" value={stats.stdDev.toFixed(4)} />
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-lime-700 hover:bg-lime-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};