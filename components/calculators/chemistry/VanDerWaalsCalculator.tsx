import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

// Constants in (L²·atm)/(mol²) and L/mol
const gasConstants: { [key: string]: { name: string, a: number, b: number } } = {
    'He': { name: 'Helium', a: 0.0346, b: 0.0238 },
    'Ne': { name: 'Neon', a: 0.211, b: 0.0171 },
    'H2': { name: 'Hydrogen', a: 0.244, b: 0.0266 },
    'N2': { name: 'Nitrogen', a: 1.39, b: 0.0391 },
    'O2': { name: 'Oxygen', a: 1.36, b: 0.0318 },
    'CO2': { name: 'Carbon Dioxide', a: 3.59, b: 0.0427 },
    'CH4': { name: 'Methane', a: 2.25, b: 0.0428 },
    'H2O': { name: 'Water', a: 5.46, b: 0.0305 },
    'custom': { name: 'Custom', a: 0, b: 0 },
};

const R = 0.08206; // L·atm/(mol·K)

export const VanDerWaalsCalculator: React.FC = () => {
    const [gas, setGas] = useState('N2');
    const [a, setA] = useState(gasConstants['N2'].a.toString());
    const [b, setB] = useState(gasConstants['N2'].b.toString());
    const [n, setN] = useState('1'); // moles
    const [V, setV] = useState('22.4'); // Liters
    const [T, setT] = useState('273.15'); // Kelvin
    const [error, setError] = useState('');

    const handleGasChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newGas = e.target.value;
        setGas(newGas);
        if (newGas !== 'custom') {
            setA(gasConstants[newGas].a.toString());
            setB(gasConstants[newGas].b.toString());
        }
    };

    const calculations = useMemo(() => {
        setError('');
        const numA = parseFloat(a);
        const numB = parseFloat(b);
        const numN = parseFloat(n);
        const numV = parseFloat(V);
        const numT = parseFloat(T);
        
        if ([numN, numV, numT].some(v => isNaN(v) || v <= 0) || isNaN(numA) || isNaN(numB) || numB < 0) {
            setError('All inputs must be valid, positive numbers (except b).');
            return null;
        }
        if (numV <= numN * numB) {
            setError('Volume must be greater than n*b.');
            return null;
        }

        const pressure = (numN * R * numT) / (numV - numN * numB) - (numA * numN**2) / numV**2;
        return { pressure };
    }, [a, b, n, V, T]);
    
    const handleReset = () => { handleGasChange({ target: { value: 'N2' } } as any); setN('1'); setV('22.4'); setT('273.15'); setError(''); triggerHapticFeedback(40);};

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="text-sm text-gray-400 mb-1">Gas</label>
                    <select value={gas} onChange={handleGasChange} className="w-full bg-gray-700 p-2 rounded">
                        {Object.entries(gasConstants).map(([key, {name}]) => <option key={key} value={key}>{name}</option>)}
                    </select>
                </div>
                <div>
                    <label className="text-sm text-gray-400 mb-1">Moles (n)</label>
                    <input type="number" value={n} onChange={e => setN(e.target.value)} className="w-full bg-gray-700 p-2 rounded" />
                </div>
                <div>
                    <label className="text-sm text-gray-400 mb-1">Volume (V) in Liters</label>
                    <input type="number" value={V} onChange={e => setV(e.target.value)} className="w-full bg-gray-700 p-2 rounded" />
                </div>
                <div>
                    <label className="text-sm text-gray-400 mb-1">Temperature (T) in Kelvin</label>
                    <input type="number" value={T} onChange={e => setT(e.target.value)} className="w-full bg-gray-700 p-2 rounded" />
                </div>
                <div>
                    <label className="text-sm text-gray-400 mb-1">Constant 'a' (L²·atm/mol²)</label>
                    <input type="number" value={a} onChange={e => setA(e.target.value)} disabled={gas !== 'custom'} className="w-full bg-gray-700 p-2 rounded disabled:bg-gray-800" />
                </div>
                <div>
                    <label className="text-sm text-gray-400 mb-1">Constant 'b' (L/mol)</label>
                    <input type="number" value={b} onChange={e => setB(e.target.value)} disabled={gas !== 'custom'} className="w-full bg-gray-700 p-2 rounded disabled:bg-gray-800" />
                </div>
            </div>
             <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {error && <p className="text-red-400 text-center">{error}</p>}
            {calculations && !error && (
                 <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <p className="text-gray-400">Pressure (P)</p>
                    <p className="text-2xl font-bold text-violet-300">{calculations.pressure.toFixed(4)} atm</p>
                </div>
            )}
        </div>
    );
};