import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SegmentedControl } from '../SegmentedControl';

type Dimensions = {
    length: string;
    width: string;
    height: string;
    lengthUnit: string;
    widthUnit: string;
    heightUnit: string;
};

const initialInputs: Dimensions = {
    length: '', width: '', height: '',
    lengthUnit: 'meters', widthUnit: 'meters', heightUnit: 'meters'
};
const initialErrors = { length: '', width: '', height: '' };

const lengthWidthUnits = { meters: 'm', centimeters: 'cm', feet: 'ft', inches: 'in' };
const heightUnits = { meters: 'm', millimeters: 'mm', feet: 'ft', inches: 'in' };
const outputUnits = { cubic_meters: 'm³', cubic_yards: 'yd³', cubic_feet: 'ft³' };

// Create options arrays for the SegmentedControl component
const lengthWidthOptions = Object.entries(lengthWidthUnits).map(([value, label]) => ({ value, label }));
const heightOptions = Object.entries(heightUnits).map(([value, label]) => ({ value, label }));
const outputOptions = Object.entries(outputUnits).map(([value, label]) => ({ value, label }));

const toMeters: { [key: string]: number } = {
    meters: 1,
    centimeters: 0.01,
    millimeters: 0.001,
    feet: 0.3048,
    inches: 0.0254,
};

const fromCubicMeters: { [key: string]: number } = {
    cubic_meters: 1,
    cubic_yards: 1.30795,
    cubic_feet: 35.3147,
};


export const ConcreteVolumeCalculator: React.FC = () => {
    const [inputs, setInputs] = useState<Dimensions>(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const [outputUnit, setOutputUnit] = useState('cubic_meters');
    const previousVolumeRef = useRef<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: 'length' | 'width' | 'height'; value: string };
        setInputs(prev => ({ ...prev, [id]: value }));

        // Reset error if the field is empty, but don't proceed with validation
        if (value.trim() === '') {
            setErrors(prev => ({ ...prev, [id]: '' }));
            return;
        }

        // Use Number() for stricter parsing. It returns NaN for inputs like "10abc".
        const numValue = Number(value);

        if (Number.isNaN(numValue)) {
            setErrors(prev => ({ ...prev, [id]: 'Please enter a valid number.' }));
        } else if (numValue <= 0) {
            setErrors(prev => ({ ...prev, [id]: 'Dimensions must be positive.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const handleUnitChange = (field: 'lengthUnit' | 'widthUnit' | 'heightUnit', newValue: string) => {
        setInputs(prev => ({ ...prev, [field]: newValue }));
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setOutputUnit('cubic_meters');
    };

    const hasErrors = Object.values(errors).some(e => e !== '');
    const hasAllInputs = inputs.length.trim() !== '' && inputs.width.trim() !== '' && inputs.height.trim() !== '';

    const volumeInCubicMeters = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;

        const l = Number(inputs.length) * toMeters[inputs.lengthUnit];
        const w = Number(inputs.width) * toMeters[inputs.widthUnit];
        const h = Number(inputs.height) * toMeters[inputs.heightUnit];
        
        // This check is a safeguard in case of race conditions with state updates
        if ([l, w, h].some(isNaN)) return null;

        return l * w * h;
    }, [inputs, hasErrors, hasAllInputs]);

    const displayResult = useMemo(() => {
        if (volumeInCubicMeters === null) return null;
        
        const convertedVolume = volumeInCubicMeters * fromCubicMeters[outputUnit];
        return {
            value: convertedVolume.toFixed(4),
            unit: outputUnits[outputUnit as keyof typeof outputUnits],
        };
    }, [volumeInCubicMeters, outputUnit]);


    useEffect(() => {
        if (displayResult?.value && displayResult.value !== previousVolumeRef.current) {
            triggerHapticFeedback(70);
        }
        previousVolumeRef.current = displayResult?.value || null;
    }, [displayResult]);

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="length" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Length</label>
                <div className="flex items-center space-x-2">
                    <input type="number" id="length" value={inputs.length} onChange={handleInputChange} className={`flex-grow bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 ${errors.length ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500'}`} placeholder="e.g., 10" />
                    <SegmentedControl 
                        options={lengthWidthOptions} 
                        value={inputs.lengthUnit} 
                        onChange={(val) => handleUnitChange('lengthUnit', val)} 
                    />
                </div>
                {errors.length && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.length}</p>}
            </div>

            <div>
                <label htmlFor="width" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Width</label>
                 <div className="flex items-center space-x-2">
                    <input type="number" id="width" value={inputs.width} onChange={handleInputChange} className={`flex-grow bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 ${errors.width ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500'}`} placeholder="e.g., 5" />
                    <SegmentedControl 
                        options={lengthWidthOptions} 
                        value={inputs.widthUnit} 
                        onChange={(val) => handleUnitChange('widthUnit', val)} 
                    />
                </div>
                {errors.width && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.width}</p>}
            </div>

            <div>
                <label htmlFor="height" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Height / Depth</label>
                 <div className="flex items-center space-x-2">
                    <input type="number" id="height" value={inputs.height} onChange={handleInputChange} className={`flex-grow bg-gray-100 dark:bg-gray-700 border rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 h-11 ${errors.height ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600 focus:ring-cyan-500'}`} placeholder="e.g., 0.2" />
                    <SegmentedControl 
                        options={heightOptions} 
                        value={inputs.heightUnit} 
                        onChange={(val) => handleUnitChange('heightUnit', val)} 
                    />
                </div>
                {errors.height && <p className="text-red-500 dark:text-red-400 text-sm mt-1">{errors.height}</p>}
            </div>
            {displayResult && (
                 <>
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4">
                        <div className="flex justify-between items-center mb-2">
                             <p className="text-gray-600 dark:text-gray-400">Calculated Volume</p>
                             <SegmentedControl 
                                options={outputOptions}
                                value={outputUnit}
                                onChange={setOutputUnit}
                             />
                        </div>
                        <p className="text-3xl font-bold text-cyan-600 dark:text-cyan-400 text-center">{displayResult.value} <span className="text-xl">{displayResult.unit}</span></p>
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-700 dark:hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};