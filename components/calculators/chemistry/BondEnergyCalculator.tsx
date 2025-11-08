
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';

const bondData: { [key: string]: { energy: number } } = {
    'H-H': { energy: 436 }, 'C-H': { energy: 413 }, 'N-H': { energy: 391 },
    'O-H': { energy: 463 }, 'F-H': { energy: 567 }, 'Cl-H': { energy: 431 },
    'C-C': { energy: 348 }, 'C=C': { energy: 614 }, 'C≡C': { energy: 839 },
    'C-O': { energy: 358 }, 'C=O': { energy: 799 }, 'O=O': { energy: 495 },
    'N-N': { energy: 163 }, 'N≡N': { energy: 941 }, 'Cl-Cl': { energy: 242 },
};

export const BondEnergyCalculator: React.FC = () => {
    const [selectedBond, setSelectedBond] = useState('C-H');
    
    const bondInfo = bondData[selectedBond];
    
    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="bondSelect" className="block text-sm font-medium text-gray-400 mb-1">Select a Chemical Bond</label>
                <select
                    id="bondSelect"
                    value={selectedBond}
                    onChange={e => { setSelectedBond(e.target.value); triggerHapticFeedback(30); }}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-violet-500"
                >
                    {Object.keys(bondData).map(bond => (
                        <option key={bond} value={bond}>{bond}</option>
                    ))}
                </select>
            </div>
            
            {bondInfo && (
                <div className="bg-gray-800 p-4 rounded-lg text-center animate-fade-in">
                    <p className="text-gray-400">Average Bond Energy</p>
                    <p className="text-4xl font-bold text-violet-300">{bondInfo.energy} <span className="text-2xl">kJ/mol</span></p>
                </div>
            )}
            
            <p className="text-sm text-gray-400">
                Bond energy (or bond enthalpy) is the energy required to break one mole of a specific bond in the gas phase. Higher bond energy indicates a stronger, more stable chemical bond. The values shown here are averages.
            </p>
        </div>
    );
};
