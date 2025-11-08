import React, { useState, useEffect } from 'react';
import { runAllRegistered, getResults, clearResults } from '../tests/test-runner';

type TestResult = { name: string; success: boolean; error?: string };

export const TestRunner: React.FC = () => {
    const [results, setResults] = useState<TestResult[]>([]);
    const [isRunning, setIsRunning] = useState(true);

    useEffect(() => {
        const run = async () => {
            setIsRunning(true);
            clearResults();
            await runAllRegistered();
            setResults(getResults());
            setIsRunning(false);
        };
        run();
    }, []);

    const passedCount = results.filter(r => r.success).length;
    const failedCount = results.length - passedCount;

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-900 text-white font-mono">
            <h1 className="text-3xl font-bold mb-6 border-b-2 border-gray-700 pb-2">Test Suite Results</h1>
            
            {isRunning && <p className="text-yellow-400">Running tests...</p>}

            {!isRunning && (
                 <div className="mb-6 p-4 rounded-lg bg-gray-800 flex space-x-8">
                    <p className="text-xl">
                        <span className="font-bold">Total Tests: </span>
                        <span>{results.length}</span>
                    </p>
                    <p className="text-xl text-green-400">
                        <span className="font-bold">Passed: </span>
                        <span>{passedCount}</span>
                    </p>
                    <p className="text-xl text-red-400">
                         <span className="font-bold">Failed: </span>
                         <span>{failedCount}</span>
                    </p>
                </div>
            )}
            
            <div className="space-y-2">
                {results.map((result, index) => (
                    <div key={index} className={`p-3 rounded ${result.success ? 'bg-green-900/50' : 'bg-red-900/50'}`}>
                        <p className="font-bold">
                            <span className={result.success ? 'text-green-400' : 'text-red-400'}>{result.success ? '✓' : '✗'}</span>
                            <span className="ml-2">{result.name}</span>
                        </p>
                        {!result.success && (
                            <pre className="mt-2 p-2 bg-black/50 rounded text-red-300 text-sm whitespace-pre-wrap">{result.error}</pre>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
