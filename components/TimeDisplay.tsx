import React, { useState, useEffect } from 'react';

export const TimeDisplay: React.FC = () => {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timerId = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000); // Update every second

        return () => {
            clearInterval(timerId);
        };
    }, []);

    const formattedTime = currentTime.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });

    return (
        <div
            className="hidden sm:flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg w-auto h-auto px-4 py-2 min-w-[200px]"
        >
            <div className="font-mono text-4xl font-bold text-sky-600 dark:text-sky-300 tracking-wider">{formattedTime}</div>
        </div>
    );
};