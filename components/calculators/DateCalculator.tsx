import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';

type Mode = 'duration' | 'calculate';

const getTodayISO = () => new Date().toISOString().split('T')[0];

export const DateCalculator: React.FC = () => {
    const [mode, setMode] = useState<Mode>('duration');
    const [startDate, setStartDate] = useState(getTodayISO());
    const [endDate, setEndDate] = useState(getTodayISO());
    const [days, setDays] = useState('30');
    const [daysError, setDaysError] = useState('');
    const [operation, setOperation] = useState('add');

    const handleModeChange = (newMode: Mode) => {
        triggerHapticFeedback(30);
        setMode(newMode);
    };

    const handleDaysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setDays(value);
        if (value.trim() === '') {
            setDaysError('');
            return;
        }
        const numValue = Number(value);
        if (Number.isNaN(numValue) || !Number.isInteger(numValue) || numValue <= 0) {
            setDaysError('Must be a positive integer.');
        } else {
            setDaysError('');
        }
    };

    const duration = useMemo(() => {
        if (mode !== 'duration') return null;
        const start = new Date(startDate);
        const end = new Date(endDate);
        if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;
        
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return {
            days: diffDays,
            weeks: (diffDays / 7).toFixed(1),
            months: (diffDays / 30.44).toFixed(1),
        };
    }, [mode, startDate, endDate]);

    const calculatedDate = useMemo(() => {
        if (mode !== 'calculate' || daysError) return null;
        const start = new Date(startDate);
        const numDays = parseInt(days, 10);
        if (isNaN(start.getTime()) || isNaN(numDays)) return null;
        
        const newDate = new Date(start);
        if (operation === 'add') {
            newDate.setDate(newDate.getDate() + numDays);
        } else {
            newDate.setDate(newDate.getDate() - numDays);
        }
        return newDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    }, [mode, startDate, days, operation, daysError]);
    
    return (
        <div className="space-y-4">
            <div className="bg-gray-800 p-1 rounded-lg flex space-x-1">
                <button onClick={() => handleModeChange('duration')} className={`w-1/2 py-2 rounded-md font-semibold ${mode === 'duration' ? 'bg-purple-600' : 'hover:bg-gray-700'}`}>Duration Between Dates</button>
                <button onClick={() => handleModeChange('calculate')} className={`w-1/2 py-2 rounded-md font-semibold ${mode === 'calculate' ? 'bg-purple-600' : 'hover:bg-gray-700'}`}>Add/Subtract Days</button>
            </div>

            {mode === 'duration' && (
                <div className="space-y-4">
                    <div>
                        <label htmlFor="startDate" className="text-sm text-gray-400">Start Date</label>
                        <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full bg-gray-700 p-2 rounded mt-1" />
                    </div>
                    <div>
                        <label htmlFor="endDate" className="text-sm text-gray-400">End Date</label>
                        <input type="date" id="endDate" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full bg-gray-700 p-2 rounded mt-1" />
                    </div>
                    {duration && (
                         <div className="bg-gray-800 p-4 rounded-lg text-center">
                            <p className="text-gray-400 mb-2">Duration</p>
                            <p className="text-3xl font-bold text-purple-400">{duration.days} days</p>
                            <p className="text-lg text-purple-300">({duration.weeks} weeks or {duration.months} months)</p>
                        </div>
                    )}
                </div>
            )}

            {mode === 'calculate' && (
                 <div className="space-y-4">
                     <div>
                        <label htmlFor="startDateCalc" className="text-sm text-gray-400">Start Date</label>
                        <input type="date" id="startDateCalc" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full bg-gray-700 p-2 rounded mt-1" />
                    </div>
                    <div className="flex items-start space-x-2">
                        <div className="w-24 flex-shrink-0">
                            <label className="text-sm text-gray-400 invisible">Op</label>
                            <select value={operation} onChange={e => setOperation(e.target.value)} className="w-full bg-gray-700 p-2 rounded h-11 mt-1">
                                <option value="add">Add</option>
                                <option value="subtract">Subtract</option>
                            </select>
                        </div>
                        <div className="flex-grow">
                             <label htmlFor="days" className="text-sm text-gray-400">Days</label>
                             <input type="number" id="days" value={days} onChange={handleDaysChange} className={`w-full bg-gray-700 p-2 rounded mt-1 ${daysError ? 'border border-red-500' : ''}`} />
                             {daysError && <p className="text-red-400 text-xs mt-1">{daysError}</p>}
                        </div>
                    </div>
                    {calculatedDate && (
                        <div className="bg-gray-800 p-4 rounded-lg text-center">
                            <p className="text-gray-400 mb-2">Resulting Date</p>
                            <p className="text-3xl font-bold text-purple-400">{calculatedDate}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};