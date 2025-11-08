
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';
import { elementData } from './elementData';

const ResultDisplay: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-violet-300">{value}</p>
    </div>
);

export const IsotopeProperties: React.FC = () => {
    const [symbol, setSymbol] = useState('C');
    const [massNum, setMassNum] = useState('14');
    const [error, setError] = useState('');

    const calculations = useMemo(() => {
        setError('');
        const element = elementData.find(el => el.symbol.toLowerCase() === symbol.trim().toLowerCase());
        const massNumber = parseInt(massNum, 10);

        if (!element) {
            setError('Element symbol not found.');
            return null;
        }
        if (isNaN(massNumber) || massNumber <= 0 || !Number.isInteger(massNumber)) {
            setError('Mass number must be a positive integer.');
            return null;
        }

        const protons = element.atomicNumber;
        const electrons = element.atomicNumber; // Assuming neutral atom
        const neutrons = massNumber - protons;

        if (neutrons < 0) {
            setError('Mass number cannot be less than the number of protons.');
            return null;
        }
        
        return { protons, neutrons, electrons };
    }, [symbol, massNum]);
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setSymbol('C');
        setMassNum('14');
        setError('');
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Element Symbol</label>
                    <input type="text" value={symbol} onChange={e => setSymbol(e.target.value)} className="w-full bg-gray-700 p-2 rounded" placeholder="e.g., C" />
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Mass Number</label>
                    <input type="number" value={massNum} onChange={e => setMassNum(e.target.value)} className="w-full bg-gray-700 p-2 rounded" placeholder="e.g., 14" />
                </div>
            </div>
            {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
             <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && !error && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                    <ResultDisplay label="Protons" value={calculations.protons} />
                    <ResultDisplay label="Neutrons" value={calculations.neutrons} />
                    <ResultDisplay label="Electrons" value={calculations.electrons} />
                </div>
            )}
        </div>
    );
};
