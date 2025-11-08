import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../../utils/haptics';
import { ResetIcon } from '../../icons/ResetIcon';

declare global {
    interface Window { functionPlot: any; }
}
const g = 9.81;

const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-cyan-300">{value} <span className="text-sm font-normal">{unit}</span></p>
    </div>
);

export const ProjectileMotion: React.FC = () => {
    const [velocity, setVelocity] = useState('50');
    const [angle, setAngle] = useState('45');
    const [errors, setErrors] = useState({ velocity: '', angle: ''});
    const graphRef = useRef<HTMLDivElement>(null);

    const handleInputChange = (field: 'velocity' | 'angle') => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        if (field === 'velocity') setVelocity(value);
        else setAngle(value);

        if (value.trim() === '') {
            setErrors(prev => ({...prev, [field]: ''}));
            return;
        }

        const numValue = Number(value);
        if (Number.isNaN(numValue)) {
            setErrors(prev => ({...prev, [field]: 'Invalid number.'}));
        } else if (numValue < 0) {
            setErrors(prev => ({...prev, [field]: 'Cannot be negative.'}));
        } else {
            setErrors(prev => ({...prev, [field]: ''}));
        }
    };
    
    const hasErrors = Object.values(errors).some(e => e);

    const calculations = useMemo(() => {
        if (hasErrors) return null;
        const v0 = parseFloat(velocity);
        const theta = parseFloat(angle) * (Math.PI / 180);
        if (isNaN(v0) || v0 < 0 || isNaN(theta)) return null;
        
        const v0x = v0 * Math.cos(theta);
        const v0y = v0 * Math.sin(theta);
        const timeToPeak = v0y / g;
        const totalTime = 2 * timeToPeak;
        const maxHeight = (v0y ** 2) / (2 * g);
        const range = v0x * totalTime;

        return { v0x, v0y, timeToPeak, totalTime, maxHeight, range };
    }, [velocity, angle, hasErrors]);

    useEffect(() => {
        const plotContainer = graphRef.current;
        if (plotContainer && calculations && calculations.range > 0) {
            try {
                plotContainer.innerHTML = '';
                window.functionPlot({
                    target: plotContainer,
                    width: plotContainer.clientWidth > 0 ? plotContainer.clientWidth - 10 : 300,
                    height: 300,
                    grid: true,
                    xAxis: { label: 'Range (m)', domain: [0, calculations.range * 1.1] },
                    yAxis: { label: 'Height (m)', domain: [0, calculations.maxHeight * 1.1] },
                    data: [{
                        fnType: 'parametric',
                        x: `${calculations.v0x.toFixed(5)} * t`,
                        y: `${calculations.v0y.toFixed(5)} * t - 0.5 * ${g} * t^2`,
                        range: [0, calculations.totalTime],
                        graphType: 'polyline'
                    }]
                });
            } catch (err) { console.error("Plotting error:", err); }
        }
    }, [calculations]);
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setVelocity('50');
        setAngle('45');
        setErrors({ velocity: '', angle: ''});
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Initial Velocity (v₀) in m/s</label>
                    <input type="number" value={velocity} onChange={handleInputChange('velocity')} className={`w-full bg-gray-700 p-2 rounded ${errors.velocity ? 'border border-red-500' : ''}`} />
                    {errors.velocity && <p className="text-red-400 text-xs mt-1">{errors.velocity}</p>}
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Launch Angle (θ) in degrees</label>
                    <input type="number" value={angle} onChange={handleInputChange('angle')} className={`w-full bg-gray-700 p-2 rounded ${errors.angle ? 'border border-red-500' : ''}`} />
                     {errors.angle && <p className="text-red-400 text-xs mt-1">{errors.angle}</p>}
                </div>
            </div>
            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="ml-4 flex items-center space-x-2 bg-gray-600 hover:bg-gray-500 py-2 px-4 rounded-lg"><ResetIcon className="h-4 w-4" /> Reset</button>
            </div>
            {calculations && (
                <>
                    <div className="bg-gray-800 p-4 rounded-lg space-y-1">
                        <ResultDisplay label="Time to Peak" value={calculations.timeToPeak.toFixed(3)} unit="s" />
                        <ResultDisplay label="Total Flight Time" value={calculations.totalTime.toFixed(3)} unit="s" />
                        <ResultDisplay label="Maximum Height" value={calculations.maxHeight.toFixed(3)} unit="m" />
                        <ResultDisplay label="Range" value={calculations.range.toFixed(3)} unit="m" />
                    </div>
                    <div ref={graphRef} className="w-full h-[300px] bg-white rounded-lg p-2"></div>
                </>
            )}
        </div>
    );
};