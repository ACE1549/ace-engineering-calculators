import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { Pillar3DViewer } from './Pillar3DViewer';
import { SegmentedControl } from '../SegmentedControl';

const soilTypes = {
    soft: { name: 'Soft Strata (e.g., Soft Clay)', bearingCapacityMetric: 100, bearingCapacityImperial: 2088.54 }, // metric: kN/m², imperial: psf
    medium: { name: 'Medium Strata (e.g., Stiff Clay)', bearingCapacityMetric: 250, bearingCapacityImperial: 5221.35 },
    hard: { name: 'Hard Strata (e.g., Rock)', bearingCapacityMetric: 500, bearingCapacityImperial: 10442.7 },
};

const safetyFactor = 2.5;
const gravity = 9.81; // m/s²

const initialInputs = {
    roofWeight: '1500',
    additionalLoad: '100',
    pillars: '4',
    soilType: 'medium',
    roofWeightUnit: 'kg',
    additionalLoadUnit: 'kg',
};

const initialErrors = {
    roofWeight: '',
    additionalLoad: '',
    pillars: '',
};

const metricOptions = [{ value: 'kg', label: 'kg' }, { value: 't', label: 't' }];
const imperialOptions = [{ value: 'lb', label: 'lb' }, { value: 'kip', label: 'kip' }];

export const StructuralLoadCalculator: React.FC = () => {
    const [unitSystem, setUnitSystem] = useState<'metric' | 'imperial'>('metric');
    const [inputs, setInputs] = useState(initialInputs);
    const [errors, setErrors] = useState(initialErrors);
    const previousResultRef = useRef<any>(null);

    useEffect(() => {
        if (unitSystem === 'metric') {
            setInputs(prev => ({
                ...prev,
                roofWeightUnit: 'kg',
                additionalLoadUnit: 'kg',
            }));
        } else {
            setInputs(prev => ({
                ...prev,
                roofWeightUnit: 'lb',
                additionalLoadUnit: 'lb',
            }));
        }
    }, [unitSystem]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setInputs(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setErrors(prev => ({ ...prev, [id]: 'Must be a positive number.' }));
        } else {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };
    
    const handleSoilTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setInputs(prev => ({ ...prev, soilType: e.target.value }));
    };

    const handleUnitChange = (field: 'roofWeightUnit' | 'additionalLoadUnit', newValue: string) => {
        setInputs(prev => ({ ...prev, [field]: newValue }));
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setInputs(initialInputs);
        setErrors(initialErrors);
        setUnitSystem('metric');
    };
    
    const hasErrors = Object.values(errors).some(e => e !== '');
    const hasAllInputs = inputs.roofWeight && inputs.additionalLoad && inputs.pillars;

    const result = useMemo(() => {
        if (hasErrors || !hasAllInputs) return null;

        const convertToNewtons = (valStr: string, unit: string): number => {
            const val = parseFloat(valStr);
            if (isNaN(val)) return 0;
            switch (unit) {
                case 'kg': return val * gravity;
                case 't': return val * 1000 * gravity;
                case 'lb': return val * 4.44822;
                case 'kip': return val * 1000 * 4.44822;
                default: return 0;
            }
        };

        const roofWeightInN = convertToNewtons(inputs.roofWeight, inputs.roofWeightUnit);
        const additionalLoadInN = convertToNewtons(inputs.additionalLoad, inputs.additionalLoadUnit);
        const numPillars = parseInt(inputs.pillars, 10);
        const soil = soilTypes[inputs.soilType as keyof typeof soilTypes];

        if (roofWeightInN <= 0 || isNaN(numPillars) || numPillars <= 0) return null;
        
        const totalLoadNewton = roofWeightInN + additionalLoadInN;
        const loadPerPillarNewton = totalLoadNewton / numPillars;
        
        const soilBearingCapacityPa = unitSystem === 'metric'
            ? soil.bearingCapacityMetric * 1000 // kN/m² to Pa (N/m²)
            : soil.bearingCapacityImperial * 47.88026; // psf to Pa
        
        const requiredArea_m2 = (loadPerPillarNewton * safetyFactor) / soilBearingCapacityPa;
        const pillarSide_m = Math.sqrt(requiredArea_m2);
        
        let foundationDepth_m = 1.0; // Default for medium
        if (inputs.soilType === 'soft') foundationDepth_m = 1.5;
        else if (inputs.soilType === 'hard') foundationDepth_m = 0.5;
        
        const foundationPressure_Pa = soilBearingCapacityPa / safetyFactor;

        if (unitSystem === 'metric') {
            return {
                system: 'metric',
                totalLoad: (totalLoadNewton / gravity).toFixed(2),
                totalLoadUnit: 'kg',
                pillarLoad: (loadPerPillarNewton / 1000).toFixed(2),
                pillarLoadUnit: 'kN',
                requiredArea: requiredArea_m2.toFixed(3),
                requiredAreaUnit: 'm²',
                pillarSide: (pillarSide_m * 100).toFixed(2),
                pillarSideUnit: 'cm',
                foundationDepth: foundationDepth_m.toFixed(2),
                foundationDepthUnit: 'm',
                foundationPressure: (foundationPressure_Pa / 1000).toFixed(2),
                foundationPressureUnit: 'kPa',
                // Always pass metric to 3D viewer
                pillarSideCm: pillarSide_m * 100,
                foundationDepthMeters: foundationDepth_m,
            };
        } else { // Imperial
            return {
                system: 'imperial',
                totalLoad: (totalLoadNewton / 4.44822).toFixed(2),
                totalLoadUnit: 'lb',
                pillarLoad: (loadPerPillarNewton / 4448.22).toFixed(2),
                pillarLoadUnit: 'kip',
                requiredArea: (requiredArea_m2 * 10.7639).toFixed(2),
                requiredAreaUnit: 'ft²',
                pillarSide: (pillarSide_m * 3.28084 * 12).toFixed(2),
                pillarSideUnit: 'in',
                foundationDepth: (foundationDepth_m * 3.28084).toFixed(2),
                foundationDepthUnit: 'ft',
                foundationPressure: (foundationPressure_Pa / 47.88026).toFixed(2),
                foundationPressureUnit: 'psf',
                // Always pass metric to 3D viewer
                pillarSideCm: pillarSide_m * 100,
                foundationDepthMeters: foundationDepth_m,
            };
        }
    }, [inputs, unitSystem, hasErrors, hasAllInputs]);

    useEffect(() => {
        if (result && JSON.stringify(result) !== JSON.stringify(previousResultRef.current)) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result;
    }, [result]);

    const ResultDisplay: React.FC<{ label: string; value: string; unit: string }> = ({ label, value, unit }) => (
        <div className="flex justify-between items-baseline">
            <p className="text-gray-400">{label}:</p>
            <p className="text-xl font-bold text-cyan-300">{value} <span className="text-base font-normal text-gray-400">{unit}</span></p>
        </div>
    );
        
    return (
        <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Unit System</label>
                <div className="bg-gray-800 p-1 rounded-lg flex space-x-1" role="group">
                    <button
                        onClick={() => setUnitSystem('metric')}
                        className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 ${
                            unitSystem === 'metric' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                        }`}
                        aria-pressed={unitSystem === 'metric'}
                    >
                        Metric (SI)
                    </button>
                    <button
                        onClick={() => setUnitSystem('imperial')}
                        className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 ${
                            unitSystem === 'imperial' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                        }`}
                        aria-pressed={unitSystem === 'imperial'}
                    >
                        Imperial (US)
                    </button>
                </div>
            </div>

            <div>
                <label htmlFor="roofWeight" className="block text-sm font-medium text-gray-400 mb-1">{`Total Roof Weight (${unitSystem === 'metric' ? 'Mass' : 'Weight'})`}</label>
                <div className="flex items-center space-x-2">
                    <input 
                        type="number" 
                        id="roofWeight" 
                        value={inputs.roofWeight} 
                        onChange={handleInputChange} 
                        className={`flex-grow bg-gray-700 border rounded-md p-2 text-white focus:ring-2 h-11 ${errors.roofWeight ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-500'}`}
                    />
                    <SegmentedControl 
                        options={unitSystem === 'metric' ? metricOptions : imperialOptions} 
                        value={inputs.roofWeightUnit} 
                        onChange={(val) => handleUnitChange('roofWeightUnit', val)} 
                    />
                </div>
                {errors.roofWeight && <p className="text-red-400 text-sm mt-1">{errors.roofWeight}</p>}
            </div>
            
            <div>
                <label htmlFor="additionalLoad" className="block text-sm font-medium text-gray-400 mb-1">{`Additional Load (${unitSystem === 'metric' ? 'Mass' : 'Weight'})`}</label>
                <div className="flex items-center space-x-2">
                    <input 
                        type="number" 
                        id="additionalLoad" 
                        value={inputs.additionalLoad} 
                        onChange={handleInputChange} 
                        className={`flex-grow bg-gray-700 border rounded-md p-2 text-white focus:ring-2 h-11 ${errors.additionalLoad ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-500'}`}
                    />
                    <SegmentedControl 
                        options={unitSystem === 'metric' ? metricOptions : imperialOptions} 
                        value={inputs.additionalLoadUnit} 
                        onChange={(val) => handleUnitChange('additionalLoadUnit', val)} 
                    />
                </div>
                {errors.additionalLoad && <p className="text-red-400 text-sm mt-1">{errors.additionalLoad}</p>}
            </div>

             <div>
                <label htmlFor="pillars" className="block text-sm font-medium text-gray-400 mb-1">Number of Support Pillars</label>
                <input type="number" id="pillars" value={inputs.pillars} onChange={handleInputChange} className={`w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${errors.pillars ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-cyan-500'}`} placeholder="e.g., 4" min="1" step="1" />
                {errors.pillars && <p className="text-red-400 text-sm mt-1">{errors.pillars}</p>}
            </div>
             <div>
                <label htmlFor="soilType" className="block text-sm font-medium text-gray-400 mb-1">Soil Bearing Strata</label>
                <select id="soilType" value={inputs.soilType} onChange={handleSoilTypeChange} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-cyan-500">
                    {Object.entries(soilTypes).map(([key, { name }]) => (
                        <option key={key} value={key}>{name}</option>
                    ))}
                </select>
            </div>
            {result && (
                <>
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 space-y-3">
                        <ResultDisplay label="Total Load" value={result.totalLoad} unit={result.totalLoadUnit} />
                        <ResultDisplay label="Load per Pillar" value={result.pillarLoad} unit={result.pillarLoadUnit} />
                        <hr className="border-gray-700"/>
                        <ResultDisplay label="Foundation Pressure" value={result.foundationPressure} unit={result.foundationPressureUnit} />
                        <ResultDisplay label="Required Pillar Area" value={result.requiredArea} unit={result.requiredAreaUnit} />
                        <ResultDisplay label="Suggested Pillar Dimensions" value={`${result.pillarSide} x ${result.pillarSide}`} unit={result.pillarSideUnit} />
                        <ResultDisplay label="Estimated Min. Foundation Depth" value={result.foundationDepth} unit={result.foundationDepthUnit} />
                    </div>
                     <div className="mt-6">
                        <h3 className="text-lg font-semibold text-gray-400 mb-2 text-center">3D Visualization</h3>
                        <p className="text-xs text-gray-500 text-center mb-2">Click and drag to rotate the model</p>
                        <Pillar3DViewer
                            pillarSideCm={result.pillarSideCm}
                            foundationDepthMeters={result.foundationDepthMeters}
                        />
                    </div>
                </>
            )}
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-cyan-700 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};