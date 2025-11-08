import React, { useState, useMemo, useEffect } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { FloorPlan2DViewer } from './FloorPlan2DViewer';
import { FloorPlan3DViewer } from './FloorPlan3DViewer';

interface Dimension {
    width: number;
    length: number;
}

interface PlanItem extends Dimension {
    id: number;
    name: string;
}

const FEET_TO_METERS = 0.3048;
const METERS_SQ_TO_FEET_SQ = 10.7639;

const COST_RATES = {
    USD: {
        'USA_Midwest': { name: 'USA (Midwest)', unit: 'm²', greyStructure: 1615, electricalRate: 430, plumbingRate: 377, finishingRate: 861, currencySymbol: '$' },
        'USA_East': { name: 'USA (East Coast)', unit: 'm²', greyStructure: 2153, electricalRate: 592, plumbingRate: 538, finishingRate: 1184, currencySymbol: '$' },
        'USA_West': { name: 'USA (West Coast)', unit: 'm²', greyStructure: 3229, electricalRate: 753, plumbingRate: 700, finishingRate: 1615, currencySymbol: '$' },
    },
    PKR: {
        'PK_Lahore': { name: 'Pakistan (Lahore)', unit: 'm²', greyStructure: 30138, electricalRate: 5382, plumbingRate: 4844, finishingRate: 23680, currencySymbol: 'Rs.' },
        'PK_Karachi': { name: 'Pakistan (Karachi)', unit: 'm²', greyStructure: 34444, electricalRate: 6458, plumbingRate: 5920, finishingRate: 26910, currencySymbol: 'Rs.' },
    },
    CAD: {
        'CA_Central': { name: 'Canada (Central)', unit: 'm²', greyStructure: 1937, electricalRate: 484, plumbingRate: 430, finishingRate: 969, currencySymbol: 'C$' },
    },
    EUR: { 
        'EU_Central': { name: 'Europe (Central)', unit: 'm²', greyStructure: 1830, electricalRate: 517, plumbingRate: 452, finishingRate: 1022, currencySymbol: '€' } 
    },
    GBP: { 
        'UK_London': { name: 'UK (London)', unit: 'm²', greyStructure: 2691, electricalRate: 646, plumbingRate: 592, finishingRate: 1399, currencySymbol: '£' } 
    },
    INR: { 
        'IN_Mumbai': { name: 'India (Mumbai)', unit: 'm²', greyStructure: 23142, electricalRate: 3229, plumbingRate: 2691, finishingRate: 10764, currencySymbol: '₹' } 
    },
    AUD: { 
        'AU_Sydney': { name: 'Australia (Sydney)', unit: 'm²', greyStructure: 3014, electricalRate: 700, plumbingRate: 646, finishingRate: 1507, currencySymbol: 'A$' } 
    },
};

interface PlanItemInput {
    id: number;
    name: string;
    width: string;
    length: string;
    errors?: { width?: string; length?: string; };
}

const initialPlot = { width: '10', length: '15' };

const CostResultDisplay: React.FC<{ label: string; value: string; }> = ({ label, value }) => (
    <div className="flex justify-between items-baseline py-1.5 border-b border-gray-700">
        <p className="text-gray-400">{label}:</p>
        <p className="text-lg font-semibold text-cyan-300">{value}</p>
    </div>
);

const RateInput: React.FC<{
    id: string;
    label: string;
    note?: string;
    value: string;
    unit: string;
    currencySymbol: string;
    isManual: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, note, value, unit, currencySymbol, isManual, onChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-400 mb-1">
            {label}
            {note && <span className="text-xs text-gray-500"> - {note}</span>}
        </label>
        <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">
                {currencySymbol}
            </span>
            <input
                type="number"
                id={id}
                value={value}
                onChange={onChange}
                disabled={!isManual}
                className="w-full bg-gray-700 border-t border-b border-gray-600 p-2 text-white focus:ring-2 focus:ring-cyan-500 disabled:bg-gray-800 disabled:text-gray-400"
            />
            <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">
                /{unit}
            </span>
        </div>
    </div>
);


export const HousePlanGenerator: React.FC = () => {
    const [plot, setPlot] = useState(initialPlot);
    const [plotErrors, setPlotErrors] = useState({ width: '', length: '' });
    const [plotUnit, setPlotUnit] = useState('meters');
    const [currency, setCurrency] = useState('USD');
    const [region, setRegion] = useState('USA_Midwest');
    const [viewMode, setViewMode] = useState<'2D' | '3D'>('2D');
    
    // State for each category
    const [bedrooms, setBedrooms] = useState<PlanItemInput[]>([{ id: 1, name: 'Bedroom 1', width: '4', length: '5' }]);
    const [bathrooms, setBathrooms] = useState<PlanItemInput[]>([{ id: 1, name: 'Bathroom 1', width: '2', length: '3' }]);
    const [kitchens, setKitchens] = useState<PlanItemInput[]>([{ id: 1, name: 'Kitchen', width: '3', length: '4' }]);
    const [drawingRooms, setDrawingRooms] = useState<PlanItemInput[]>([{ id: 1, name: 'Drawing Room', width: '5', length: '6' }]);
    const [diningRooms, setDiningRooms] = useState<PlanItemInput[]>([{ id: 1, name: 'Dining Room', width: '4', length: '4' }]);

    const [nextId, setNextId] = useState(2);

    // New state for costing
    const [rateMode, setRateMode] = useState<'auto' | 'manual'>('auto');
    const [manualRates, setManualRates] = useState({
        greyStructure: '', electricalRate: '', plumbingRate: '', finishingRate: ''
    });
    const [otherCosts, setOtherCosts] = useState('');
    const [otherCostsError, setOtherCostsError] = useState('');

     useEffect(() => {
        const availableRegions = Object.keys(COST_RATES[currency as keyof typeof COST_RATES]);
        setRegion(availableRegions[0]);
    }, [currency]);

    const handlePlotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target as { id: 'width' | 'length', value: string };
        setPlot(prev => ({ ...prev, [id]: value }));

        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setPlotErrors(prev => ({ ...prev, [id]: 'Must be > 0' }));
        } else {
            setPlotErrors(prev => ({ ...prev, [id]: '' }));
        }
    };
    
    const createItemUpdater = <T extends PlanItemInput>(
        setItems: React.Dispatch<React.SetStateAction<T[]>>
    ) => (id: number, field: 'name' | 'width' | 'length', value: string) => {
        setItems(prevItems =>
            prevItems.map(item => {
                if (item.id !== id) return item;

                const updatedItem = { ...item, [field]: value };
                
                if (field === 'width' || field === 'length') {
                    const numValue = parseFloat(value);
                    const currentErrors = updatedItem.errors || {};

                    if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
                        currentErrors[field] = 'Must be > 0';
                    } else {
                        delete currentErrors[field];
                    }
                    updatedItem.errors = currentErrors;
                }
                return updatedItem;
            })
        );
    };
    
    const addItem = <T extends PlanItemInput>(
        setItems: React.Dispatch<React.SetStateAction<T[]>>,
        namePrefix: string
    ) => () => {
        triggerHapticFeedback(30);
        setItems(prev => [...prev, { id: nextId, name: `${namePrefix} ${prev.length + 1}`, width: '', length: '' } as T]);
        setNextId(prev => prev + 1);
    };

    const removeItem = <T extends PlanItemInput>(
        setItems: React.Dispatch<React.SetStateAction<T[]>>
    ) => (id: number) => {
        triggerHapticFeedback(30);
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setPlot(initialPlot);
        setPlotErrors({ width: '', length: '' });
        setPlotUnit('meters');
        setCurrency('USD');
        setBedrooms([{ id: 1, name: 'Bedroom 1', width: '4', length: '5' }]);
        setBathrooms([{ id: 1, name: 'Bathroom 1', width: '2', length: '3' }]);
        setKitchens([{ id: 1, name: 'Kitchen', width: '3', length: '4' }]);
        setDrawingRooms([{ id: 1, name: 'Drawing Room', width: '5', length: '6' }]);
        setDiningRooms([{ id: 1, name: 'Dining Room', width: '4', length: '4' }]);
        setNextId(2);
        setRateMode('auto');
        setManualRates({ greyStructure: '', electricalRate: '', plumbingRate: '', finishingRate: '' });
        setOtherCosts('');
        setOtherCostsError('');
    };
    
    const handleRateModeChange = (newMode: 'auto' | 'manual') => {
        triggerHapticFeedback(30);
        setRateMode(newMode);
        if (newMode === 'manual') {
            const currentRates = (COST_RATES as any)[currency]?.[region];
            if (currentRates) {
                setManualRates({
                    greyStructure: String(currentRates.greyStructure),
                    electricalRate: String(currentRates.electricalRate),
                    plumbingRate: String(currentRates.plumbingRate),
                    finishingRate: String(currentRates.finishingRate),
                });
            }
        }
    };

    const handleManualRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setManualRates(prev => ({ ...prev, [id]: value }));
    };

    const handleOtherCostsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setOtherCosts(value);
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue < 0)) {
            setOtherCostsError('Must be a non-negative number.');
        } else {
            setOtherCostsError('');
        }
    };

    const calculationMemo = useMemo(() => {
        const hasPlotErrors = Object.values(plotErrors).some(e => e);
        const plotWidthMeters = plotUnit === 'feet' ? parseFloat(plot.width) * FEET_TO_METERS : parseFloat(plot.width);
        const plotLengthMeters = plotUnit === 'feet' ? parseFloat(plot.length) * FEET_TO_METERS : parseFloat(plot.length);
        const plotArea = (!hasPlotErrors && plotWidthMeters > 0 && plotLengthMeters > 0) ? plotWidthMeters * plotLengthMeters : 0;
        const plotAreaSqFt = plotArea * METERS_SQ_TO_FEET_SQ;
        
        let currentBuiltUpArea = 0;
        let hasItemErrors = false;
        const parseItems = (items: PlanItemInput[], type: string) => 
            items.map(item => {
                const w = parseFloat(item.width);
                const l = parseFloat(item.length);
                const itemHasErrors = item.errors && (item.errors.width || item.errors.length);
                if (itemHasErrors) hasItemErrors = true;

                const isValid = !itemHasErrors && w > 0 && l > 0;
                if(isValid) currentBuiltUpArea += w * l;
                return { ...item, width: w, length: l, isValid, type };
            }).filter(item => item.isValid);

        const allItems = [ ...parseItems(bedrooms, 'bedroom'), ...parseItems(bathrooms, 'bathroom'), ...parseItems(kitchens, 'kitchen'), ...parseItems(drawingRooms, 'drawing'), ...parseItems(diningRooms, 'dining')];
        const builtUpAreaSqFt = currentBuiltUpArea * METERS_SQ_TO_FEET_SQ;
        const hasValidInputs = !hasPlotErrors && !hasItemErrors && plotArea > 0 && allItems.length > 0;
        
        // Costing Logic
        const autoRates = (COST_RATES as any)[currency]?.[region];
        const parsedManualRates = {
            greyStructure: parseFloat(manualRates.greyStructure), electricalRate: parseFloat(manualRates.electricalRate),
            plumbingRate: parseFloat(manualRates.plumbingRate), finishingRate: parseFloat(manualRates.finishingRate),
        };
        const activeRates = rateMode === 'auto' ? autoRates : parsedManualRates;
        const parsedOtherCosts = parseFloat(otherCosts) || 0;

        let greyStructureCost = 0, electricalCost = 0, plumbingCost = 0, finishingCost = 0, totalCost = 0;

        if (activeRates && hasValidInputs && !Object.values(activeRates).some(isNaN)) {
            greyStructureCost = currentBuiltUpArea * activeRates.greyStructure;
            electricalCost = currentBuiltUpArea * activeRates.electricalRate;
            plumbingCost = currentBuiltUpArea * activeRates.plumbingRate;
            finishingCost = currentBuiltUpArea * activeRates.finishingRate;
            totalCost = greyStructureCost + electricalCost + plumbingCost + finishingCost + parsedOtherCosts;
        }

        return { 
            plotArea, plotAreaSqFt, builtUpArea: currentBuiltUpArea, builtUpAreaSqFt, hasValidInputs, 
            allItemsWithDims: allItems,
            roomsForViewer: allItems.filter(item => item.type !== 'bathroom'),
            bathroomsForViewer: allItems.filter(item => item.type === 'bathroom'),
            plotDimMeters: { width: plotWidthMeters, length: plotLengthMeters },
            autoRates, greyStructureCost, electricalCost, plumbingCost, finishingCost,
            totalCost, otherCosts: parsedOtherCosts,
            currencySymbol: autoRates?.currencySymbol || '$',
            rateUnit: autoRates?.unit === 'm²' ? 'm²' : 'sq ft',
        };
    }, [plot, plotErrors, plotUnit, currency, region, bedrooms, bathrooms, kitchens, drawingRooms, diningRooms, rateMode, manualRates, otherCosts]);

    const areaWarning = calculationMemo.builtUpArea > calculationMemo.plotArea;

    const renderItemInputs = (
        items: PlanItemInput[],
        updateFn: (id: number, field: 'name' | 'width' | 'length', value: string) => void,
        removeFn: (id: number) => void,
        addFn: () => void,
        title: string
    ) => (
        <div className="p-4 bg-gray-800 rounded-lg">
            <h3 className="font-semibold text-lg text-gray-300 mb-2">{title}</h3>
            <p className="text-xs text-gray-500 mb-2">Note: All room dimensions must be entered in meters.</p>
            <div className="space-y-2">{items.map(item => (
                 <div key={item.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2 bg-gray-700/50 rounded-md">
                    <input
                        type="text"
                        value={item.name}
                        onChange={(e) => updateFn(item.id, 'name', e.target.value)}
                        placeholder="Name"
                        className="bg-gray-600 border border-gray-500 rounded p-1 text-white"
                    />
                    <div>
                        <input
                            type="number"
                            value={item.width}
                            onChange={(e) => updateFn(item.id, 'width', e.target.value)}
                            placeholder="Width (m)"
                            className={`w-full bg-gray-600 border rounded p-1 text-white ${item.errors?.width ? 'border-red-500' : 'border-gray-500'}`}
                        />
                        {item.errors?.width && <p className="text-red-400 text-xs mt-1">{item.errors.width}</p>}
                    </div>
                    <div className="flex items-start">
                        <div className="flex-grow">
                            <input
                                type="number"
                                value={item.length}
                                onChange={(e) => updateFn(item.id, 'length', e.target.value)}
                                placeholder="Length (m)"
                                className={`w-full bg-gray-600 border rounded p-1 text-white ${item.errors?.length ? 'border-red-500' : 'border-gray-500'}`}
                            />
                            {item.errors?.length && <p className="text-red-400 text-xs mt-1">{item.errors.length}</p>}
                        </div>
                        {items.length > 1 && <button onClick={() => removeFn(item.id)} className="ml-2 text-red-400 hover:text-red-300 p-1 text-xl font-bold">&times;</button>}
                    </div>
                </div>
            ))}</div>
            <button onClick={addFn} className="mt-2 text-sm bg-cyan-800 hover:bg-cyan-700 px-3 py-1 rounded">Add {title.slice(0,-1)}</button>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="p-4 bg-gray-800 rounded-lg">
                <h3 className="font-semibold text-lg text-gray-300 mb-2">1. Plot Dimensions</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-end space-x-2">
                        <div className="flex-grow">
                            <label htmlFor="width" className="text-sm text-gray-400">Plot Width</label>
                            <input type="number" id="width" value={plot.width} onChange={handlePlotChange} className={`w-full bg-gray-700 border rounded p-2 mt-1 ${plotErrors.width ? 'border-red-500' : 'border-gray-600'}`} />
                            {plotErrors.width && <p className="text-red-400 text-xs mt-1">{plotErrors.width}</p>}
                        </div>
                         <select value={plotUnit} onChange={e => setPlotUnit(e.target.value)} className="bg-gray-700 border border-gray-600 rounded p-2 h-11">
                            <option value="meters">Meters</option>
                            <option value="feet">Feet</option>
                        </select>
                    </div>
                     <div className="flex items-end space-x-2">
                         <div className="flex-grow">
                            <label htmlFor="length" className="text-sm text-gray-400">Plot Length</label>
                            <input type="number" id="length" value={plot.length} onChange={handlePlotChange} className={`w-full bg-gray-700 border rounded p-2 mt-1 ${plotErrors.length ? 'border-red-500' : 'border-gray-600'}`} />
                             {plotErrors.length && <p className="text-red-400 text-xs mt-1">{plotErrors.length}</p>}
                        </div>
                         <select value={plotUnit} onChange={e => setPlotUnit(e.target.value)} className="bg-gray-700 border border-gray-600 rounded p-2 h-11">
                            <option value="meters">Meters</option>
                            <option value="feet">Feet</option>
                        </select>
                    </div>
                </div>
            </div>
            
            {renderItemInputs(bedrooms, createItemUpdater(setBedrooms), removeItem(setBedrooms), addItem(setBedrooms, 'Bedroom'), '2. Bedrooms')}
            {renderItemInputs(bathrooms, createItemUpdater(setBathrooms), removeItem(setBathrooms), addItem(setBathrooms, 'Bathroom'), '3. Bathrooms')}
            {renderItemInputs(kitchens, createItemUpdater(setKitchens), removeItem(setKitchens), addItem(setKitchens, 'Kitchen'), '4. Kitchens')}
            {renderItemInputs(drawingRooms, createItemUpdater(setDrawingRooms), removeItem(setDrawingRooms), addItem(setDrawingRooms, 'Drawing Room'), '5. Drawing Rooms')}
            {renderItemInputs(diningRooms, createItemUpdater(setDiningRooms), removeItem(setDiningRooms), addItem(setDiningRooms, 'Dining Room'), '6. Dining Rooms')}
            
            {calculationMemo.hasValidInputs && (
                <>
                    <div className="bg-gray-800 p-4 rounded-lg text-center">
                         <h3 className="font-semibold text-lg text-gray-300 mb-2">Area Summary</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-400">Total Plot Area</p>
                                <p className="text-2xl font-bold text-cyan-400">{calculationMemo.plotArea.toFixed(2)} m²</p>
                                <p className="text-lg text-gray-300">{calculationMemo.plotAreaSqFt.toFixed(2)} sqft</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-400">Total Built-up Area</p>
                                <p className={`text-2xl font-bold ${areaWarning ? 'text-red-400' : 'text-cyan-400'}`}>{calculationMemo.builtUpArea.toFixed(2)} m²</p>
                                <p className={`text-lg ${areaWarning ? 'text-red-400' : 'text-gray-300'}`}>{calculationMemo.builtUpAreaSqFt.toFixed(2)} sqft</p>
                            </div>
                         </div>
                         {areaWarning && <p className="text-red-400 text-sm mt-2">Warning: Built-up area exceeds plot area.</p>}
                    </div>
                    
                     <div className="bg-gray-800 p-4 rounded-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-lg text-gray-300">Floor Plan Layout</h3>
                            <div className="bg-gray-900 p-1 rounded-lg flex space-x-1" role="group">
                                <button
                                    onClick={() => setViewMode('2D')}
                                    className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${
                                        viewMode === '2D' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                                    }`}
                                    aria-pressed={viewMode === '2D'}
                                >
                                    2D
                                </button>
                                <button
                                    onClick={() => setViewMode('3D')}
                                    className={`px-3 py-1 rounded-md text-sm font-semibold transition-colors ${
                                        viewMode === '3D' ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                                    }`}
                                    aria-pressed={viewMode === '3D'}
                                >
                                    3D
                                </button>
                            </div>
                        </div>
                        
                        <p className="text-xs text-gray-500 mb-4 text-center">
                            {viewMode === '2D'
                                ? 'A simple, approximate packing of rooms within the plot dimensions.'
                                : 'A 3D representation. Click and drag to rotate the model.'}
                        </p>

                        {viewMode === '2D' ? (
                            <FloorPlan2DViewer
                                plot={calculationMemo.plotDimMeters}
                                rooms={calculationMemo.roomsForViewer}
                                bathrooms={calculationMemo.bathroomsForViewer}
                            />
                        ) : (
                            <FloorPlan3DViewer
                                plot={calculationMemo.plotDimMeters}
                                rooms={calculationMemo.roomsForViewer}
                                bathrooms={calculationMemo.bathroomsForViewer}
                            />
                        )}
                    </div>

                     <div className="bg-gray-800 p-4 rounded-lg space-y-4">
                        <h3 className="font-semibold text-lg text-gray-300">Cost Estimation</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="currency" className="text-sm text-gray-400 mb-1">Currency:</label>
                                <select id="currency" value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2">
                                    {Object.keys(COST_RATES).map(curr => <option key={curr} value={curr}>{curr}</option>)}
                                </select>
                            </div>
                            <div>
                                <label htmlFor="region" className="text-sm text-gray-400 mb-1">Region/City:</label>
                                <select id="region" value={region} onChange={e => setRegion(e.target.value)} className="w-full bg-gray-700 border border-gray-600 rounded p-2">
                                    {Object.entries(COST_RATES[currency as keyof typeof COST_RATES]).map(([regionKey, regionData]) => (
                                        <option key={regionKey} value={regionKey}>{regionData.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="bg-gray-900/50 p-1 rounded-lg flex space-x-1">
                            <button onClick={() => handleRateModeChange('auto')} className={`w-1/2 py-2 rounded-md text-sm font-semibold ${rateMode === 'auto' ? 'bg-cyan-600' : 'hover:bg-gray-700'}`}>Automatic Market Rates</button>
                            <button onClick={() => handleRateModeChange('manual')} className={`w-1/2 py-2 rounded-md text-sm font-semibold ${rateMode === 'manual' ? 'bg-cyan-600' : 'hover:bg-gray-700'}`}>Manual Override</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                            <RateInput id="greyStructure" label="Grey Structure Rate" value={rateMode === 'auto' ? calculationMemo.autoRates?.greyStructure : manualRates.greyStructure} unit={calculationMemo.rateUnit} currencySymbol={calculationMemo.currencySymbol} isManual={rateMode === 'manual'} onChange={handleManualRateChange} />
                            <RateInput id="electricalRate" label="Electrical Work Rate" value={rateMode === 'auto' ? calculationMemo.autoRates?.electricalRate : manualRates.electricalRate} unit={calculationMemo.rateUnit} currencySymbol={calculationMemo.currencySymbol} isManual={rateMode === 'manual'} onChange={handleManualRateChange} />
                            <RateInput id="plumbingRate" label="Plumbing Work Rate" value={rateMode === 'auto' ? calculationMemo.autoRates?.plumbingRate : manualRates.plumbingRate} unit={calculationMemo.rateUnit} currencySymbol={calculationMemo.currencySymbol} isManual={rateMode === 'manual'} onChange={handleManualRateChange} />
                            <RateInput id="finishingRate" label="Finishing Work Rate" note="Flooring, Paint, etc." value={rateMode === 'auto' ? calculationMemo.autoRates?.finishingRate : manualRates.finishingRate} unit={calculationMemo.rateUnit} currencySymbol={calculationMemo.currencySymbol} isManual={rateMode === 'manual'} onChange={handleManualRateChange} />
                        </div>
                        <div>
                            <label htmlFor="otherCosts" className="block text-sm font-medium text-gray-400 mb-1">Other Costs <span className="text-xs text-gray-500">- Fixed Amount (Landscaping, Gates, etc.)</span></label>
                            <div className="flex">
                                <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-600 bg-gray-600 text-gray-300 text-sm">{calculationMemo.currencySymbol}</span>
                                <input type="number" id="otherCosts" value={otherCosts} onChange={handleOtherCostsChange} className={`w-full bg-gray-700 border rounded-r-md p-2 text-white focus:ring-2 focus:ring-cyan-500 ${otherCostsError ? 'border-red-500' : 'border-gray-600'}`} />
                            </div>
                            {otherCostsError && <p className="text-red-400 text-sm mt-1">{otherCostsError}</p>}
                        </div>

                        <div className="space-y-1 pt-4 border-t border-gray-700/50">
                            <h4 className="font-semibold text-gray-300 text-center mb-2">Itemized Cost Breakdown</h4>
                            <CostResultDisplay label="Grey Structure Cost" value={`${calculationMemo.currencySymbol} ${calculationMemo.greyStructureCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                            <CostResultDisplay label="Electrical Work Cost" value={`${calculationMemo.currencySymbol} ${calculationMemo.electricalCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                            <CostResultDisplay label="Plumbing Work Cost" value={`${calculationMemo.currencySymbol} ${calculationMemo.plumbingCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                            <CostResultDisplay label="Finishing Work Cost" value={`${calculationMemo.currencySymbol} ${calculationMemo.finishingCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />
                            <CostResultDisplay label="Other Costs" value={`${calculationMemo.currencySymbol} ${calculationMemo.otherCosts.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`} />

                            <div className="pt-2 mt-2 border-t-2 border-cyan-500">
                                <div className="flex justify-between items-baseline">
                                    <p className="font-bold text-gray-300">Total Approximate Cost:</p>
                                    <p className="text-2xl font-bold text-cyan-300">{calculationMemo.currencySymbol} {calculationMemo.totalCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                                </div>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-4 text-center">Cost estimations are based on illustrative market rates. Actual costs will vary.</p>
                    </div>
                </>
            )}

            <div className="flex justify-end pt-2">
                <button onClick={handleReset} className="flex items-center space-x-2 bg-cyan-700 hover:bg-cyan-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};