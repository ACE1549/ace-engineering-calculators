
import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';
import { StepByStepSolution } from '../../StepByStepSolution';

type Coeffs = { a: string, b: string, c: string };
type Errors = { a: string, b: string, c: string };
interface Step { title: string; content: React.ReactNode; }

const formatNumber = (num: number) => Number(num.toPrecision(5));
const initialCoeffs = { a: '1', b: '-3', c: '2' };
const initialErrors = { a: '', b: '', c: '' };

export const EquationSolver: React.FC = () => {
    const [coeffs, setCoeffs] = useState<Coeffs>(initialCoeffs);
    const [errors, setErrors] = useState<Errors>(initialErrors);
    const [result, setResult] = useState<string | null>(null);
    const [steps, setSteps] = useState<Step[]>([]);

    const handleSolve = () => {
        triggerHapticFeedback(50);
        let solution = '';
        const newSteps: Step[] = [];

        const a = parseFloat(coeffs.a);
        const b = parseFloat(coeffs.b);
        const c = parseFloat(coeffs.c);

        if (Object.values(errors).some(e => e)) {
            setResult('Please fix the errors in the inputs.');
            setSteps([]);
            return;
        }

        if (!isNaN(a) && !isNaN(b) && !isNaN(c)) {
             if (a === 0) {
                solution = 'Invalid quadratic equation (a cannot be 0).';
                setSteps([]);
            } else {
                newSteps.push({
                    title: 'Step 1: Identify Coefficients',
                    content: `From ax² + bx + c = 0, we have: a = ${a}, b = ${b}, c = ${c}.`
                });

                const discriminant = b * b - 4 * a * c;
                newSteps.push({
                    title: 'Step 2: Calculate Discriminant (Δ)',
                    content: `Δ = b² - 4ac = (${b})² - 4(${a})(${c}) = ${formatNumber(discriminant)}.`
                });

                newSteps.push({
                    title: 'Step 3: Apply Quadratic Formula',
                    content: 'The roots are found using x = (-b ± √Δ) / 2a.'
                });

                if (discriminant > 0) {
                    const x1 = (-b + Math.sqrt(discriminant)) / (2 * a);
                    const x2 = (-b - Math.sqrt(discriminant)) / (2 * a);
                    solution = `Two real roots: x₁ = ${formatNumber(x1)}, x₂ = ${formatNumber(x2)}`;
                    newSteps.push({
                        title: 'Step 4: Calculate Real Roots',
                        content: (
                            <>
                                {`x₁ = (-(${b}) + √${formatNumber(discriminant)}) / (2 * ${a}) = ${formatNumber(x1)}`}
                                <br />
                                {`x₂ = (-(${b}) - √${formatNumber(discriminant)}) / (2 * ${a}) = ${formatNumber(x2)}`}
                            </>
                        )
                    });
                } else if (discriminant === 0) {
                    const x = -b / (2 * a);
                    solution = `One real root: x = ${formatNumber(x)}`;
                     newSteps.push({
                        title: 'Step 4: Calculate Single Real Root',
                        content: `x = -(${b}) / (2 * ${a}) = ${formatNumber(x)}`
                    });
                } else {
                    const realPart = -b / (2 * a);
                    const imagPart = Math.sqrt(-discriminant) / (2 * a);
                    solution = `Two complex roots: x₁ = ${formatNumber(realPart)} + ${formatNumber(imagPart)}i, x₂ = ${formatNumber(realPart)} - ${formatNumber(imagPart)}i`;
                     newSteps.push({
                        title: 'Step 4: Calculate Complex Roots',
                        content: (
                            <>
                                {`x = (-(${b}) ± √${formatNumber(discriminant)}) / (2 * ${a})`}
                                <br />
                                {`x = (-(${b}) ± ${formatNumber(Math.sqrt(-discriminant))}i) / ${2*a}`}
                                <br />
                                {`x₁ = ${formatNumber(realPart)} + ${formatNumber(imagPart)}i`}
                                <br />
                                {`x₂ = ${formatNumber(realPart)} - ${formatNumber(imagPart)}i`}
                            </>
                        )
                    });
                }
            }
        } else {
            solution = 'Invalid or missing inputs.';
            setSteps([]);
        }
        setResult(solution);
        setSteps(newSteps);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setCoeffs(initialCoeffs);
        setErrors(initialErrors);
        setResult(null);
        setSteps([]);
    };
    
    const handleCoeffChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCoeffs(prev => ({...prev, [name]: value} as Coeffs));

        if (value.trim() !== '' && value.trim() !== '-' && isNaN(Number(value))) {
            setErrors(prev => ({...prev, [name]: 'Invalid'}));
        } else {
            setErrors(prev => ({...prev, [name]: ''}));
        }
    };

    const inputClass = (name: keyof Coeffs) => `w-16 bg-gray-700 p-1 rounded text-center ${errors[name] ? 'border border-red-500' : ''}`;

    return (
        <div className="space-y-6">
            <div className="p-4 bg-gray-800 rounded-lg">
                 <div className="flex items-center justify-center space-x-2 text-xl">
                    <input name="a" value={coeffs.a} onChange={handleCoeffChange} className={inputClass('a')} />
                    <span>x² +</span>
                    <input name="b" value={coeffs.b} onChange={handleCoeffChange} className={inputClass('b')} />
                    <span>x +</span>
                    <input name="c" value={coeffs.c} onChange={handleCoeffChange} className={inputClass('c')} />
                    <span>= 0</span>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <button onClick={handleSolve} className="w-full bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-4 rounded-lg">Solve</button>
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 text-white py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /><span>Reset</span></button>
            </div>

            {result && (
                <div className="bg-gray-800 p-4 rounded-lg text-center">
                    <p className="text-gray-400">Solution</p>
                    <p className="text-2xl font-bold text-rose-300">{result}</p>
                    <StepByStepSolution steps={steps} />
                </div>
            )}
        </div>
    );
};
