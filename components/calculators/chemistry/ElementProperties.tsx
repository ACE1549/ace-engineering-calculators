
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';
import { elementData } from './elementData';

const ResultDisplay: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-violet-300">{value}</p>
    </div>
);

export const ElementProperties: React.FC = () => {
    const [input, setInput] = useState('Fe');
    const [result, setResult] = useState<any | null>(null);
    const [error, setError] = useState('');

    const handleSearch = () => {
        triggerHapticFeedback(50);
        const searchTerm = input.trim().toLowerCase();
        if (!searchTerm) {
            setError('Please enter an element name or symbol.');
            setResult(null);
            return;
        }

        const found = elementData.find(el => el.symbol.toLowerCase() === searchTerm || el.name.toLowerCase() === searchTerm);
        
        if (found) {
            setResult(found);
            setError('');
        } else {
            setError('Element not found. Please check the name or symbol.');
            setResult(null);
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInput('Fe');
        setResult(null);
        setError('');
    };

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="elementInput" className="block text-sm font-medium text-gray-400 mb-1">Enter Element Symbol or Name</label>
                <div className="flex space-x-2">
                    <input
                        type="text"
                        id="elementInput"
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-violet-500"
                        placeholder="e.g., Fe or Iron"
                    />
                    <button onClick={handleSearch} className="bg-violet-600 hover:bg-violet-500 text-white font-bold py-2 px-4 rounded-lg">Find</button>
                </div>
                {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
            </div>
            
            {result && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1 animate-fade-in">
                    <ResultDisplay label="Name" value={result.name} />
                    <ResultDisplay label="Symbol" value={result.symbol} />
                    <ResultDisplay label="Atomic Number" value={result.atomicNumber} />
                    <ResultDisplay label="Atomic Mass" value={result.atomicMass} />
                    <ResultDisplay label="Classification" value={result.classification} />
                </div>
            )}

            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-violet-700 hover:bg-violet-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
