import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

const colors: { [key: string]: { value: number, multiplier: number, tolerance?: number, color: string } } = {
    black:  { value: 0, multiplier: 1,        tolerance: undefined, color: 'bg-black' },
    brown:  { value: 1, multiplier: 10,       tolerance: 1,         color: 'bg-yellow-900' },
    red:    { value: 2, multiplier: 100,      tolerance: 2,         color: 'bg-red-600' },
    orange: { value: 3, multiplier: 1000,     tolerance: undefined, color: 'bg-orange-500' },
    yellow: { value: 4, multiplier: 10000,    tolerance: undefined, color: 'bg-yellow-400' },
    green:  { value: 5, multiplier: 100000,   tolerance: 0.5,       color: 'bg-green-600' },
    blue:   { value: 6, multiplier: 1000000,  tolerance: 0.25,      color: 'bg-blue-600' },
    violet: { value: 7, multiplier: 10000000, tolerance: 0.1,       color: 'bg-violet-600' },
    gray:   { value: 8, multiplier: 100000000,tolerance: 0.05,      color: 'bg-gray-500' },
    white:  { value: 9, multiplier: 1000000000, tolerance: undefined, color: 'bg-white' },
    gold:   { value: -1,multiplier: 0.1,      tolerance: 5,         color: 'bg-yellow-500' },
    silver: { value: -2,multiplier: 0.01,     tolerance: 10,        color: 'bg-gray-400' },
};

const band1Colors = ['brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
const band2Colors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
const multiplierColors = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white', 'gold', 'silver'];
const toleranceColors = ['brown', 'red', 'green', 'blue', 'violet', 'gray', 'gold', 'silver'];

const initialBands = { band1: 'brown', band2: 'black', multiplier: 'red', tolerance: 'gold' };

const formatResistance = (r: number): string => {
    if (r >= 1000000000) return `${(r / 1000000000).toPrecision(3)} GΩ`;
    if (r >= 1000000) return `${(r / 1000000).toPrecision(3)} MΩ`;
    if (r >= 1000) return `${(r / 1000).toPrecision(3)} kΩ`;
    return `${r.toPrecision(3)} Ω`;
};

const ResistorBand: React.FC<{ bandColor: string }> = ({ bandColor }) => {
    const colorClass = colors[bandColor]?.color || 'bg-transparent';
    return <div className={`h-full w-4 ${colorClass}`}></div>;
};

const ColorSelect: React.FC<{
    label: string;
    value: string;
    onChange: (val: string) => void;
    options: string[];
}> = ({ label, value, onChange, options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{label}</label>
        <select value={value} onChange={e => {
            triggerHapticFeedback(30);
            onChange(e.target.value);
        }} className="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white capitalize focus:ring-2 focus:ring-fuchsia-500">
            {options.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
    </div>
);

export const ResistorColorCodeCalculator: React.FC = () => {
    const [band1, setBand1] = useState(initialBands.band1);
    const [band2, setBand2] = useState(initialBands.band2);
    const [multiplier, setMultiplier] = useState(initialBands.multiplier);
    const [tolerance, setTolerance] = useState(initialBands.tolerance);
    const previousResistanceRef = useRef<string | undefined>(undefined);

    const handleReset = () => {
        triggerHapticFeedback(40);
        setBand1(initialBands.band1);
        setBand2(initialBands.band2);
        setMultiplier(initialBands.multiplier);
        setTolerance(initialBands.tolerance);
    };

    const result = useMemo(() => {
        const val1 = colors[band1].value;
        const val2 = colors[band2].value;
        const mult = colors[multiplier].multiplier;
        const tol = colors[tolerance].tolerance;
        
        if (val1 === undefined || val2 === undefined || mult === undefined || tol === undefined) return null;

        const resistance = (val1 * 10 + val2) * mult;
        return { resistance: formatResistance(resistance), tolerance: tol };
    }, [band1, band2, multiplier, tolerance]);

    useEffect(() => {
        if (result?.resistance && result.resistance !== previousResistanceRef.current) {
            triggerHapticFeedback(70);
        }
        previousResistanceRef.current = result?.resistance;
    }, [result]);
    
    return (
        <div className="space-y-6">
            <div className="flex justify-center items-center h-16 bg-yellow-200 dark:bg-yellow-800/50 rounded-full w-full max-w-sm mx-auto p-2">
                <div className="bg-transparent w-8 h-full"></div>
                <ResistorBand bandColor={band1} />
                <div className="bg-transparent w-2 h-full"></div>
                <ResistorBand bandColor={band2} />
                <div className="bg-transparent w-2 h-full"></div>
                <ResistorBand bandColor={multiplier} />
                <div className="bg-transparent w-8 h-full"></div>
                <ResistorBand bandColor={tolerance} />
                <div className="bg-transparent w-8 h-full"></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <ColorSelect label="Band 1" value={band1} onChange={setBand1} options={band1Colors} />
                <ColorSelect label="Band 2" value={band2} onChange={setBand2} options={band2Colors} />
                <ColorSelect label="Multiplier" value={multiplier} onChange={setMultiplier} options={multiplierColors} />
                <ColorSelect label="Tolerance" value={tolerance} onChange={setTolerance} options={toleranceColors} />
            </div>

            {result && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-600 dark:text-gray-400">Resistance Value</p>
                    <p className="text-3xl font-bold text-fuchsia-600 dark:text-fuchsia-400">{result.resistance} <span className="text-xl">±{result.tolerance}%</span></p>
                </div>
            )}
            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-fuchsia-600 hover:bg-fuchsia-500 dark:bg-fuchsia-700 dark:hover:bg-fuchsia-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};