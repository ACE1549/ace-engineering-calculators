import React, { useState, useEffect, useRef } from 'react';

declare global {
    interface Window {
        functionPlot: any;
    }
}

export const GraphingCalculator: React.FC = () => {
    const [fn, setFn] = useState('sin(x)');
    const [error, setError] = useState('');
    const graphRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const plotContainer = graphRef.current;
        if (plotContainer) {
            try {
                // Clear previous plot and error
                plotContainer.innerHTML = '';
                setError('');
                window.functionPlot({
                    target: plotContainer,
                    width: plotContainer.clientWidth > 0 ? plotContainer.clientWidth - 10 : 300,
                    height: 400,
                    yAxis: { domain: [-5, 5] },
                    xAxis: { domain: [-5, 5] },
                    grid: true,
                    data: [{
                        fn: fn,
                        sampler: 'builtIn',
                        graphType: 'polyline'
                    }]
                });
            } catch (err) {
                console.error(err);
                setError('Error: Invalid function. Please check the syntax.');
            }
        }
    }, [fn]);

    const handlePlot = (e: React.FormEvent) => {
        e.preventDefault();
        const newFn = (e.target as any).elements.fnInput.value;
        setFn(newFn);
    };

    return (
        <div className="space-y-4">
            <form onSubmit={handlePlot} className="flex space-x-2">
                <label htmlFor="fnInput" className="flex-shrink-0 self-center text-lg font-mono">y =</label>
                <input
                    type="text"
                    id="fnInput"
                    name="fnInput"
                    defaultValue={fn}
                    className="flex-grow bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-lime-500"
                    placeholder="e.g., x^2, cos(x)"
                />
                <button type="submit" className="bg-lime-600 hover:bg-lime-500 text-white font-semibold py-2 px-4 rounded-lg">Plot</button>
            </form>
            <div ref={graphRef} id="plot" className="w-full h-[400px] bg-white rounded-lg p-2 flex items-center justify-center">
                {error && <p className="text-red-500">{error}</p>}
            </div>
        </div>
    );
};