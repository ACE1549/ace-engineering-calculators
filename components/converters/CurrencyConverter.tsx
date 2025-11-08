import React, { useState, useMemo, useEffect } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';
import { SwapIcon } from '../icons/SwapIcon';

const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

const commonCurrencies = [
  'USD', 'EUR', 'JPY', 'GBP', 'AUD', 'CAD', 'CHF', 'CNY', 'INR', 'PKR', 'AED', 'SAR'
].sort();

const initialState = {
    amount: '100',
    from: 'USD',
    to: 'PKR',
};

export const CurrencyConverter: React.FC = () => {
    const [amount, setAmount] = useState(initialState.amount);
    const [fromCurrency, setFromCurrency] = useState(initialState.from);
    const [toCurrency, setToCurrency] = useState(initialState.to);
    const [rates, setRates] = useState<{ [key: string]: number }>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);

    const fetchRates = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            setRates(data.rates);
            setLastUpdated(new Date().toLocaleString());
        } catch (e) {
            setError('Could not fetch live rates. Please check your connection.');
            console.error(e);
        } finally {
            setLoading(false);
        }
    };
    
    useEffect(() => {
        fetchRates();
    }, []);

    const result = useMemo(() => {
        if (!rates[fromCurrency] || !rates[toCurrency] || !amount) {
            return null;
        }
        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount)) return null;

        const amountInUSD = numericAmount / rates[fromCurrency];
        const convertedAmount = amountInUSD * rates[toCurrency];

        return convertedAmount.toFixed(2);

    }, [amount, fromCurrency, toCurrency, rates]);

    const handleSwap = () => {
        triggerHapticFeedback(30);
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setAmount(initialState.amount);
        setFromCurrency(initialState.from);
        setToCurrency(initialState.to);
    };
    
    const inputClass = "w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500";
    const selectClass = "w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-rose-500 h-10";

    return (
        <div className="space-y-4">
            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="amount" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Amount</label>
                    <input type="number" id="amount" value={amount} onChange={e => setAmount(e.target.value)} className={inputClass} />
                </div>
            </div>
            
            <div className="flex items-end space-x-2">
                <div className="flex-1">
                    <label htmlFor="from" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">From</label>
                    <select id="from" value={fromCurrency} onChange={e => setFromCurrency(e.target.value)} className={selectClass}>
                        {commonCurrencies.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <button onClick={handleSwap} className="p-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-lg h-10" aria-label="Swap currencies">
                    <SwapIcon className="h-5 w-5 text-gray-800 dark:text-white" />
                </button>

                <div className="flex-1">
                    <label htmlFor="to" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">To</label>
                     <select id="to" value={toCurrency} onChange={e => setToCurrency(e.target.value)} className={selectClass}>
                        {commonCurrencies.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>
            
            {loading && <p className="text-center text-gray-500 dark:text-gray-400">Fetching live rates...</p>}
            {error && <p className="text-center text-red-500 dark:text-red-400">{error}</p>}
            
            {!loading && !error && result !== null && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg mt-4 text-center">
                    <p className="text-gray-600 dark:text-gray-400">Converted Amount</p>
                    <p className="text-3xl font-bold text-rose-600 dark:text-rose-400">{result}</p>
                    {rates[fromCurrency] && rates[toCurrency] && <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
                        1 {fromCurrency} = {(rates[toCurrency] / rates[fromCurrency]).toFixed(4)} {toCurrency}
                    </p>}
                </div>
            )}
            
            {lastUpdated && <p className="text-xs text-center text-gray-400 dark:text-gray-500">Last updated: {lastUpdated}</p>}

            <div className="flex justify-end pt-2">
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-rose-600 hover:bg-rose-500 dark:bg-rose-700 dark:hover:bg-rose-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};
