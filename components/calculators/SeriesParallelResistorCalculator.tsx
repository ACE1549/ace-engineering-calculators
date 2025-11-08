import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

export const SeriesParallelResistorCalculator: React.FC = () => {
    const [mode, setMode] = useState<'series' | 'parallel'>('series');
    const [resistors, setResistors] = useState('100, 220, 470');
    const [error, setError] = useState('');

    const handleReset = () => {
        triggerHapticFeedback(40);
        setMode('series');
        setResistors('100, 220, 470');
        setError('');
    };

    const result = useMemo(() => {
        setError('');
        const values = resistors.split(/[\s,]+/).filter(Boolean).map(Number);
        
        if (values.some(isNaN)) {
            setError('Invalid input. Please enter numbers separated by commas or spaces.');
            return null;
        }
        if (values.some(r => r < 0)) {
            setError('Resistance values cannot be negative.');
            return null;
        }

        if (mode === 'series') {
            const total = values.reduce((sum, r) => sum + r, 0);
            return total.toFixed(2);
        } else { // parallel
            if (values.some(r => r === 0)) {
                return '0.00'; // Short circuit
            }
            const total = 1 / values.reduce((sum, r) => sum + (1 / r), 0);
            return total.toFixed(2);
        }
    }, [resistors, mode]);

    return (
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Circuit Type</label>
                <SegmentedControl 
                    options={[{value: 'series', label: 'Series'}, {value: 'parallel', label: 'Parallel'}]}
                    value={mode}
                    onChange={(val) => setMode(val as 'series' | 'parallel')}
                    colorClass="bg-amber-600"
                />
            </div>
            <div>
                <label htmlFor="resistors" className="block text-sm font-medium text-gray-400 mb-1">Resistor Values (Ω)</label>
                <textarea
                    id="resistors"
                    value={resistors}
                    onChange={(e) => setResistors(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white h-24 focus:ring-2 focus:ring-amber-500"
                    placeholder="e.g., 100, 220, 470"
                />
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
            </div>
            {result !== null && (
                 <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-400">Total Resistance (R_eq)</p>
                    <p className="text-3xl font-bold text-amber-400">{result} <span className="text-xl">Ω</span></p>
                </div>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-amber-700 hover:bg-amber-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};