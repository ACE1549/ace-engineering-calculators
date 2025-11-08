
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';
import { StepByStepSolution } from '../../StepByStepSolution';

type SystemSize = '2x2' | '3x3';
interface Step { title: string; content: React.ReactNode; }

const formatNumber = (num: number) => Number(num.toPrecision(5));

export const SystemOfEquationsSolver: React.FC = () => {
    const [size, setSize] = useState<SystemSize>('2x2');
    const [matrix, setMatrix] = useState<string[][]>([['2', '3', '8'], ['1', '-1', '1']]);
    const [result, setResult] = useState<string | null>(null);
    const [steps, setSteps] = useState<Step[]>([]);

    const handleSizeChange = (newSize: SystemSize) => {
        triggerHapticFeedback(30);
        setSize(newSize);
        setResult(null);
        setSteps([]);
        if (newSize === '2x2') {
            setMatrix([['2', '3', '8'], ['1', '-1', '1']]);
        } else {
            setMatrix([['1', '1', '1', '6'], ['2', '-1', '1', '3'], ['1', '2', '-1', '2']]);
        }
    };
    
    const handleMatrixChange = (row: number, col: number, value: string) => {
        const newMatrix = matrix.map(r => [...r]);
        newMatrix[row][col] = value;
        setMatrix(newMatrix);
    };

    const handleSolve = () => {
        triggerHapticFeedback(50);
        let solution = '';
        const newSteps: Step[] = [];
        const m = matrix.map(row => row.map(cell => parseFloat(cell)));
        
        if (m.flat().some(isNaN)) {
            setResult('All fields must be valid numbers.');
            setSteps([]);
            return;
        }

        if (size === '2x2') {
            const [[a, b, e], [c, d, f]] = m;
            
            newSteps.push({
                title: 'Step 1: Identify Coefficients',
                content: `Equation 1: ${a}x + ${b}y = ${e}\nEquation 2: ${c}x + ${d}y = ${f}`
            });

            const det = a * d - b * c;
            newSteps.push({
                title: 'Step 2: Calculate Main Determinant (D)',
                content: `D = ad - bc = (${a})(${d}) - (${b})(${c}) = ${formatNumber(det)}`
            });
            
            if (det === 0) {
                solution = 'No unique solution exists (determinant is 0).';
            } else {
                const detX = e * d - b * f;
                newSteps.push({
                    title: 'Step 3: Calculate Determinant Dx',
                    content: `Dx = ed - bf = (${e})(${d}) - (${b})(${f}) = ${formatNumber(detX)}`
                });

                const detY = a * f - e * c;
                 newSteps.push({
                    title: 'Step 4: Calculate Determinant Dy',
                    content: `Dy = af - ec = (${a})(${f}) - (${e})(${c}) = ${formatNumber(detY)}`
                });

                const x = detX / det;
                const y = detY / det;
                solution = `x = ${formatNumber(x)}, y = ${formatNumber(y)}`;
                newSteps.push({
                    title: 'Step 5: Find x and y',
                    content: `x = Dx / D = ${formatNumber(detX)} / ${formatNumber(det)} = ${formatNumber(x)}\ny = Dy / D = ${formatNumber(detY)} / ${formatNumber(det)} = ${formatNumber(y)}`
                });
            }
        } else { // 3x3
            const [[a, b, c, j], [d, e, f, k], [g, h, i, l]] = m;
            const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
            if (det === 0) {
                solution = 'No unique solution exists (determinant is 0).';
            } else {
                const detX = j * (e * i - f * h) - b * (k * i - f * l) + c * (k * h - e * l);
                const detY = a * (k * i - f * l) - j * (d * i - f * g) + c * (d * l - k * g);
                const detZ = a * (e * l - k * h) - b * (d * l - k * g) + j * (d * h - e * g);
                const x = detX / det;
                const y = detY / det;
                const z = detZ / det;
                solution = `x = ${formatNumber(x)}, y = ${formatNumber(y)}, z = ${formatNumber(z)}`;
            }
        }
        setResult(solution);
        setSteps(newSteps);
    };
    
    const handleReset = () => {
        handleSizeChange(size); // Resets to default for current size
    };

    const renderMatrix = () => {
        const rows = size === '2x2' ? 2 : 3;
        const cols = size === '2x2' ? 3 : 4;
        const variables = ['x', 'y', 'z'];
        return (
            <div className="space-y-2">
                {Array.from({ length: rows }).map((_, r) => (
                    <div key={r} className="flex items-center justify-center space-x-2 text-lg">
                        {Array.from({ length: cols - 1 }).map((_, c) => (
                            <React.Fragment key={c}>
                                <input 
                                    value={matrix[r][c]} 
                                    onChange={e => handleMatrixChange(r, c, e.target.value)} 
                                    className={`w-16 bg-gray-700 p-1 rounded text-center ${isNaN(parseFloat(matrix[r][c])) && matrix[r][c].trim() !== '-' ? 'border border-red-500' : ''}`}
                                />
                                <span>{variables[c]}</span>
                                {c < cols - 2 && <span>+</span>}
                            </React.Fragment>
                        ))}
                        <span>=</span>
                        <input 
                            value={matrix[r][cols - 1]} 
                            onChange={e => handleMatrixChange(r, cols - 1, e.target.value)} 
                            className={`w-16 bg-gray-700 p-1 rounded text-center ${isNaN(parseFloat(matrix[r][cols-1])) && matrix[r][cols-1].trim() !== '-' ? 'border border-red-500' : ''}`}
                        />
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-800 p-1 rounded-lg flex space-x-1" role="group">
                <button onClick={() => handleSizeChange('2x2')} className={`w-1/2 py-2 rounded-md font-semibold ${size === '2x2' ? 'bg-rose-600' : 'hover:bg-gray-700'}`}>2x2 System</button>
                <button onClick={() => handleSizeChange('3x3')} className={`w-1/2 py-2 rounded-md font-semibold ${size === '3x3' ? 'bg-rose-600' : 'hover:bg-gray-700'}`}>3x3 System</button>
            </div>
            <div className="p-4 bg-gray-800 rounded-lg">{renderMatrix()}</div>
            <div className="flex justify-between items-center">
                <button onClick={handleSolve} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-4 rounded-lg">Solve</button>
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 text-white py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /><span>Reset</span></button>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <p className="text-gray-400">Solution</p>
                    <p className="text-2xl font-bold text-rose-300">{result}</p>
                    {size === '2x2' && steps.length > 0 && <StepByStepSolution steps={steps} />}
                    {size === '3x3' && <p className="text-sm text-gray-500 mt-4">Step-by-step for 3x3 systems is not displayed due to complexity.</p>}
                </div>
            )}
        </div>
    );
};
