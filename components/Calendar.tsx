import React, { useState } from 'react';

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const Calendar: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const today = new Date();

    const getMonthData = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);
        const blanks = Array.from({ length: firstDay }, (_, i) => null);

        return [...blanks, ...dates];
    };

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };
    
    const isToday = (day: number | null) => {
        if (!day) return false;
        return (
            day === today.getDate() &&
            currentDate.getMonth() === today.getMonth() &&
            currentDate.getFullYear() === today.getFullYear()
        );
    };
    
    const monthData = getMonthData();

    return (
        <div className="w-80 bg-gray-100 dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-sky-700">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="text-sky-500 dark:text-sky-400 p-1 rounded hover:bg-gray-200 dark:hover:bg-slate-700">&lt;</button>
                <div className="font-bold text-lg text-gray-900 dark:text-white">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </div>
                <button onClick={() => changeMonth(1)} className="text-sky-500 dark:text-sky-400 p-1 rounded hover:bg-gray-200 dark:hover:bg-slate-700">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center text-sm text-gray-500 dark:text-gray-400 mb-2">
                {daysOfWeek.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
                {monthData.map((day, index) => (
                    <div
                        key={index}
                        className={`p-2 rounded ${
                            day ? 'text-gray-800 dark:text-white' : ''
                        } ${
                            isToday(day) ? 'bg-sky-500 text-white font-bold' : day ? 'hover:bg-gray-200 dark:hover:bg-slate-700' : ''
                        }`}
                    >
                        {day}
                    </div>
                ))}
            </div>
            <button onClick={onClose} className="mt-4 w-full bg-sky-600 dark:bg-sky-700 hover:bg-sky-500 dark:hover:bg-sky-600 text-white py-1 rounded">Close</button>
        </div>
    );
};