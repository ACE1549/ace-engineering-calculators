
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

type Operation = 'add' | 'subtract' | 'multiply';

// Helper to parse comma-separated string to number array
const parsePoly = (str: string): number[] => str.split(',').map(s => parseFloat(s.trim())).filter(n => !isNaN(n));

// Helper to format a polynomial from coefficients
const formatPoly = (coeffs: number[]): string => {
    if (!coeffs || coeffs.length === 0) return '0';
    let str = '';
    for (let i = 0; i < coeffs.length; i++) {
        const coeff = coeffs[i];
        if (coeff === 0) continue;
        const power = coeffs.length - 1 - i;
        
        const sign = coeff > 0 ? (str ? ' + ' : '') : ' - ';
        const absCoeff = Math.abs(coeff);
        const coeffStr = (power > 0 && absCoeff === 1) ? '' : String(absCoeff);
        const powerStr = power === 0 ? '' : (power === 1 ? 'x' : `x^${power}`);

        str += `${sign}${coeffStr}${powerStr}`;
    }
    return str.trim() || '0';
};

export const PolynomialOperations: React.FC = () => {
    const [op, setOp] = useState<Operation>('add');
    const [polyA, setPolyA] = useState('1, 0, -4'); // x^2 - 4
    const [polyB, setPolyB] = useState('1, 2'); // x + 2
    const [result, setResult] = useState<string | null>(null);
    
    const handleSolve = () => {
        triggerHapticFeedback(50);
        let solution = '';
        const a = parsePoly(polyA);
        const b = parsePoly(polyB);

        switch (op) {
            case 'add': case 'subtract': {
                const len = Math.max(a.length, b.length);
                const aPadded = [...Array(len - a.length).fill(0), ...a];
                const bPadded = [...Array(len - b.length).fill(0), ...b];
                const resCoeffs = aPadded.map((val, i) => op === 'add' ? val + bPadded[i] : val - bPadded[i]);
                solution = formatPoly(resCoeffs);
                break;
            }
            case 'multiply': {
                const resCoeffs = Array(a.length + b.length - 1).fill(0);
                for (let i = 0; i < a.length; i++) {
                    for (let j = 0; j < b.length; j++) {
                        resCoeffs[i + j] += a[i] * b[j];
                    }
                }
                solution = formatPoly(resCoeffs);
                break;
            }
        }
        setResult(solution);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setPolyA('1, 0, -4');
        setPolyB('1, 2');
        setResult(null);
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-1 rounded-lg flex flex-wrap" role="group">
                {(['add', 'subtract', 'multiply'] as Operation[]).map(o => (
                    <button key={o} onClick={() => { setOp(o); setResult(null); triggerHapticFeedback(30);}} className={`flex-1 py-2 px-1 rounded-md font-semibold text-sm capitalize ${op === o ? 'bg-rose-600' : 'hover:bg-gray-700'}`}>{o}</button>
                ))}
            </div>
            <div className="space-y-4 p-4 bg-gray-800 rounded-lg">
                <div>
                    <label htmlFor="polyA" className="block text-sm text-gray-400 mb-1">Polynomial A Coefficients</label>
                    <input id="polyA" value={polyA} onChange={e => setPolyA(e.target.value)} className="w-full bg-gray-700 p-2 rounded" placeholder="e.g., 1, -3, 2 for x²-3x+2" />
                    <p className="text-xs text-gray-500 mt-1">Formatted: {formatPoly(parsePoly(polyA))}</p>
                </div>
                <div>
                    <label htmlFor="polyB" className="block text-sm text-gray-400 mb-1">Polynomial B Coefficients</label>
                    <input id="polyB" value={polyB} onChange={e => setPolyB(e.target.value)} className="w-full bg-gray-700 p-2 rounded" placeholder="e.g., 1, -1 for x-1" />
                    <p className="text-xs text-gray-500 mt-1">Formatted: {formatPoly(parsePoly(polyB))}</p>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <button onClick={handleSolve} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-4 rounded-lg capitalize">{op}</button>
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 text-white py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /><span>Reset</span></button>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <p className="text-gray-400">Result</p>
                    <p className="text-2xl font-bold text-rose-300">{result}</p>
                </div>
            )}
        </div>
    );
};
