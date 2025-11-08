
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';

const ionData: { [key: string]: { name: string, charge: string, type: string } } = {
    'Na+': { name: 'Sodium', charge: '+1', type: 'Monatomic Cation' },
    'Mg2+': { name: 'Magnesium', charge: '+2', type: 'Monatomic Cation' },
    'Al3+': { name: 'Aluminum', charge: '+3', type: 'Monatomic Cation' },
    'Cl-': { name: 'Chloride', charge: '-1', type: 'Monatomic Anion' },
    'O2-': { name: 'Oxide', charge: '-2', type: 'Monatomic Anion' },
    'NH4+': { name: 'Ammonium', charge: '+1', type: 'Polyatomic Cation' },
    'OH-': { name: 'Hydroxide', charge: '-1', type: 'Polyatomic Anion' },
    'NO3-': { name: 'Nitrate', charge: '-1', type: 'Polyatomic Anion' },
    'SO4^2-': { name: 'Sulfate', charge: '-2', type: 'Polyatomic Anion' },
    'PO4^3-': { name: 'Phosphate', charge: '-3', type: 'Polyatomic Anion' },
    'CO3^2-': { name: 'Carbonate', charge: '-2', type: 'Polyatomic Anion' },
};

const ResultDisplay: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-violet-300">{value}</p>
    </div>
);


export const IonLookup: React.FC = () => {
    const [selectedIon, setSelectedIon] = useState('SO4^2-');
    
    const ionInfo = ionData[selectedIon];
    
    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="ionSelect" className="block text-sm font-medium text-gray-400 mb-1">Select a Common Ion</label>
                <select
                    id="ionSelect"
                    value={selectedIon}
                    onChange={e => { setSelectedIon(e.target.value); triggerHapticFeedback(30); }}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-violet-500"
                >
                    {Object.keys(ionData).map(ionFormula => (
                        <option key={ionFormula} value={ionFormula}>{ionData[ionFormula].name} ({ionFormula})</option>
                    ))}
                </select>
            </div>
            
            {ionInfo && (
                <div className="bg-gray-800 p-4 rounded-lg space-y-1 animate-fade-in">
                    <ResultDisplay label="Name" value={ionInfo.name} />
                    <ResultDisplay label="Formula" value={selectedIon} />
                    <ResultDisplay label="Charge" value={ionInfo.charge} />
                    <ResultDisplay label="Type" value={ionInfo.type} />
                </div>
            )}
        </div>
    );
};
