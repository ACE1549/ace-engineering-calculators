import React, { useState, useMemo, useEffect, useRef } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SwapIcon } from '../icons/SwapIcon';

type System = 'us' | 'imperial';

const unitsData: { [key: string]: { name: string; factor: number; system: System | 'metric' } } = {
  // US
  us_gallon: { name: 'US Gallon (gal)', factor: 3.78541, system: 'us' },
  us_quart: { name: 'US Quart (qt)', factor: 0.946353, system: 'us' },
  us_pint: { name: 'US Pint (pt)', factor: 0.473176, system: 'us' },
  us_floz: { name: 'US Fluid Ounce (fl oz)', factor: 0.0295735, system: 'us' },
  // Imperial
  imperial_gallon: { name: 'Imperial Gallon (gal)', factor: 4.54609, system: 'imperial' },
  imperial_quart: { name: 'Imperial Quart (qt)', factor: 1.13652, system: 'imperial' },
  imperial_pint: { name: 'Imperial Pint (pt)', factor: 0.568261, system: 'imperial' },
  imperial_floz: { name: 'Imperial Fluid Ounce (fl oz)', factor: 0.0284131, system: 'imperial' },
  // Metric (base unit is Liter)
  liter: { name: 'Liter (L)', factor: 1, system: 'metric' },
  milliliter: { name: 'Milliliter (mL)', factor: 0.001, system: 'metric' },
  cubic_meter: { name: 'Cubic Meter (m³)', factor: 1000, system: 'metric' },
};

const getUnitsForSystem = (system: System) => {
    return Object.entries(unitsData)
        .filter(([_, data]) => data.system === system || data.system === 'metric')
        .reduce((acc, [key, val]) => ({ ...acc, [key]: val }), {});
};

const initialState = {
    value: '1',
    fromUnit: 'us_gallon',
    toUnit: 'liter',
    error: '',
    system: 'us' as System,
};

const UnitSelect: React.FC<{ value: string, onChange: (val: string) => void, units: { [key: string]: { name: string } } }> = ({ value, onChange, units }) => (
    <select value={value} onChange={e => onChange(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-rose-500 h-10">
        {Object.keys(units).map(key => <option key={key} value={key}>{units[key].name}</option>)}
    </select>
);

export const VolumeConverter: React.FC = () => {
    const [system, setSystem] = useState<System>(initialState.system);
    const [value, setValue] = useState(initialState.value);
    const [fromUnit, setFromUnit] = useState(initialState.fromUnit);
    const [toUnit, setToUnit] = useState(initialState.toUnit);
    const [error, setError] = useState(initialState.error);
    const previousResultRef = useRef<string | undefined>(undefined);
    
    const availableUnits = useMemo(() => getUnitsForSystem(system), [system]);

    useEffect(() => {
        if (!availableUnits[fromUnit]) {
            setFromUnit(system === 'us' ? 'us_gallon' : 'imperial_gallon');
        }
        if (!availableUnits[toUnit]) {
            setToUnit('liter');
        }
    }, [system, fromUnit, toUnit, availableUnits]);

    const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setValue(newValue);
        if (newValue.trim() !== '' && isNaN(parseFloat(newValue))) {
            setError('Please enter a valid number.');
        } else {
            setError('');
        }
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setSystem(initialState.system);
        setValue(initialState.value);
        setFromUnit(initialState.fromUnit);
        setToUnit(initialState.toUnit);
        setError(initialState.error);
    };

    const result = useMemo(() => {
        if (error || !availableUnits[fromUnit] || !availableUnits[toUnit]) return '';
        const numValue = parseFloat(value);
        if (isNaN(numValue)) return '';

        const valueInBaseUnit = numValue * availableUnits[fromUnit].factor;
        const convertedValue = valueInBaseUnit / availableUnits[toUnit].factor;
        
        return convertedValue % 1 === 0 ? convertedValue.toString() : convertedValue.toFixed(6);
    }, [value, fromUnit, toUnit, error, availableUnits]);

    useEffect(() => {
        if (result && result !== previousResultRef.current) {
            triggerHapticFeedback(70);
        }
        previousResultRef.current = result;
    }, [result]);

    const handleSwap = () => {
        triggerHapticFeedback(30);
        setFromUnit(toUnit);
        setToUnit(fromUnit);
    };
    
    const handleSystemChange = (newSystem: System) => {
        triggerHapticFeedback(30);
        setSystem(newSystem);
    };

    const inputClass = `w-full bg-gray-700 border rounded-md p-2 text-white focus:ring-2 ${error ? 'border-red-500 focus:ring-red-500' : 'border-gray-600 focus:ring-rose-500'}`;

    return (
        <div className="space-y-4">
             <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Unit System</label>
                <div className="bg-gray-800 p-1 rounded-lg flex space-x-1" role="group">
                    <button
                        onClick={() => handleSystemChange('us')}
                        className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-opacity-50 ${
                            system === 'us' ? 'bg-rose-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                        }`}
                        aria-pressed={system === 'us'}
                    >
                        American (US)
                    </button>
                    <button
                        onClick={() => handleSystemChange('imperial')}
                        className={`w-1/2 py-2 rounded-md text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-opacity-50 ${
                            system === 'imperial' ? 'bg-rose-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                        }`}
                        aria-pressed={system === 'imperial'}
                    >
                        British (Imperial)
                    </button>
                </div>
            </div>

            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="fromValue" className="block text-sm font-medium text-gray-400 mb-1">From</label>
                    <input type="number" id="fromValue" value={value} onChange={handleValueChange} className={inputClass} />
                    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <div className="w-48">
                    <UnitSelect value={fromUnit} onChange={setFromUnit} units={availableUnits} />
                </div>
            </div>

            <div className="flex items-center justify-center">
                <button
                    onClick={handleSwap}
                    className="flex items-center space-x-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                    aria-label="Swap units"
                >
                    <SwapIcon className="h-4 w-4" />
                    <span>Swap Units</span>
                </button>
            </div>

            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="toValue" className="block text-sm font-medium text-gray-400 mb-1">To</label>
                    <input type="text" id="toValue" value={result} readOnly className="w-full bg-gray-800 border border-gray-600 rounded-md p-2 text-white text-2xl font-bold cursor-default" />
                </div>
                 <div className="w-48">
                    <UnitSelect value={toUnit} onChange={setToUnit} units={availableUnits} />
                </div>
            </div>
             <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-rose-700 hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};