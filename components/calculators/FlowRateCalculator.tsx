import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

// Input units
const areaUnits = { 'm2': 'm²', 'cm2': 'cm²', 'ft2': 'ft²' };
const velocityUnits = { 'ms': 'm/s', 'fts': 'ft/s' };

// Output units
const flowRateUnits = { 'm3s': 'm³/s', 'ls': 'L/s', 'ft3s': 'ft³/s' };

// Conversion to base SI units (m², m/s)
const toM2: { [key: string]: number } = { m2: 1, cm2: 0.0001, ft2: 0.092903 };
const toMs: { [key: string]: number } = { ms: 1, fts: 0.3048 };

// Conversion from base SI output (m³/s)
const fromM3s: { [key: string]: number } = { m3s: 1, ls: 1000, ft3s: 35.3147 };

// Options for SegmentedControl
const areaOptions = Object.entries(areaUnits).map(([value, label]) => ({ value, label }));
const velocityOptions = Object.entries(velocityUnits).map(([value, label]) => ({ value, label }));
const outputOptions = Object.entries(flowRateUnits).map(([value, label]) => ({ value, label }));

export const FlowRateCalculator: React.FC = () => {
    const [area, setArea] = useState('');
    const [velocity, setVelocity] = useState('');
    const [areaUnit, setAreaUnit] = useState('m2');
    const [velocityUnit, setVelocityUnit] = useState('ms');
    const [outputUnit, setOutputUnit] = useState('m3s');
    const [areaError, setAreaError] = useState('');
    const [velocityError, setVelocityError] = useState('');
    const previousResultRef = useRef<string | null>(null);

    const handleInputChange = (setter: React.Dispatch<React.SetStateAction<string>>, errorSetter: React.Dispatch<React.SetStateAction<string>>) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setter(value);

        if (value.trim() !== '' && (isNaN(parseFloat(value)) || parseFloat(value) <= 0)) {
            errorSetter('Must be a positive number.');
        } else {
            errorSetter('');
        }
    };
    
    const handleReset = () => {
        triggerHapticFeedback(40);
        setArea('');
        setVelocity('');
        setAreaUnit('m2');
        setVelocityUnit('ms');
        setOutputUnit('m3s');
        setAreaError('');
        setVelocityError('');
    };

    const flowRate = useMemo(() => {
        if (areaError || velocityError) return null;
        const a = parseFloat(area);
        const v = parseFloat(velocity);
        if (isNaN(a) || isNaN(v)) return null;

        const aInM2 = a * toM2[areaUnit as keyof typeof toM2];
        const vInMs = v * toMs[velocityUnit as keyof typeof toMs];

        const flowRateInM3s = aInM2 * vInMs;
        const convertedFlowRate = flowRateInM3s * fromM3s[outputUnit as keyof typeof fromM3s];

        return convertedFlowRate.toFixed(4);
    }, [area, velocity, areaUnit, velocityUnit, outputUnit, areaError, velocityError]);

    useEffect(() => {
        if (flowRate !== null && flowRate !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = flowRate;
    }, [flowRate]);

    return (
        <div className="space-y-4">
            <div className="text-center p-2 bg-gray-800 rounded-lg border border-blue-500/30">
                <p className="font-mono text-lg text-blue-300">Flow Rate (Q) = Area (A) × Velocity (v)</p>
            </div>
            <div>
                <label htmlFor="area" className="block text-sm font-medium text-gray-400 mb-1">Cross-sectional Area (A)</label>
                <div className="flex items-center space-x-2">
                    <input type="number" id="area" value={area} onChange={handleInputChange(setArea, setAreaError)} className={`flex-grow bg-gray-700 border rounded-md p-2 text-white h-11 ${areaError ? 'border-red-500' : 'border-gray-600'}`} />
                    <SegmentedControl options={areaOptions} value={areaUnit} onChange={setAreaUnit} colorClass="bg-blue-600" />
                </div>
                {areaError && <p className="text-red-400 text-sm mt-1">{areaError}</p>}
            </div>
            <div>
                <label htmlFor="velocity" className="block text-sm font-medium text-gray-400 mb-1">Fluid Velocity (v)</label>
                 <div className="flex items-center space-x-2">
                    <input type="number" id="velocity" value={velocity} onChange={handleInputChange(setVelocity, setVelocityError)} className={`flex-grow bg-gray-700 border rounded-md p-2 text-white h-11 ${velocityError ? 'border-red-500' : 'border-gray-600'}`} />
                    <SegmentedControl options={velocityOptions} value={velocityUnit} onChange={setVelocityUnit} colorClass="bg-blue-600" />
                </div>
                {velocityError && <p className="text-red-400 text-sm mt-1">{velocityError}</p>}
            </div>
            
            {flowRate !== null && (
                <div className="bg-gray-800 p-4 rounded-lg mt-4">
                    <div className="flex justify-between items-center mb-2">
                         <p className="text-gray-400">Flow Rate (Q)</p>
                         <SegmentedControl 
                            options={outputOptions}
                            value={outputUnit}
                            onChange={setOutputUnit}
                            colorClass="bg-blue-600"
                         />
                    </div>
                    <p className="text-3xl font-bold text-blue-400 text-center">{flowRate}</p>
                </div>
            )}

            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-blue-700 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
