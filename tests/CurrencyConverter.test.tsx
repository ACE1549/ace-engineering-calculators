import React from 'react';
import { CurrencyConverter } from '../components/converters/CurrencyConverter';
import { it, describe, expect, render, fireEvent, getByText, act } from './test-utils';

const mockApiResponse = {
    rates: {
        USD: 1, EUR: 0.92, JPY: 157, GBP: 0.78, PKR: 278.5, CAD: 1.37, AUD: 1.50, CHF: 0.90, CNY: 7.24, INR: 83.51, AED: 3.67, SAR: 3.75,
    },
};

export const runCurrencyConverterTests = () => describe('Live CurrencyConverter', () => {
    const originalFetch = window.fetch;
    let fetchCallCount = 0;

    const setupFetchMock = (success = true) => {
        fetchCallCount = 0;
        window.fetch = async (): Promise<any> => {
            fetchCallCount++;
            if (!success) {
                 return Promise.reject('API Error');
            }
            return {
                ok: true,
                json: async () => mockApiResponse,
            };
        };
    };
    
    const teardownFetchMock = () => {
        window.fetch = originalFetch;
    };

    it('fetches rates and performs initial conversion', async () => {
        setupFetchMock();
        await render(<CurrencyConverter />);
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        expect(fetchCallCount).toBe(1);
        const result = getByText('27850.00'); // 100 USD to PKR
        expect(result).not.toBeNull();
        teardownFetchMock();
    });

    it('recalculates when amount is changed', async () => {
        setupFetchMock();
        await render(<CurrencyConverter />);
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const amountInput = document.getElementById('amount')!;
        fireEvent(amountInput, 'change', { target: { value: '200' } });
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const result = getByText('55700.00'); // 200 * 278.5
        expect(result).not.toBeNull();
        teardownFetchMock();
    });
    
    it('recalculates when "from" currency is changed', async () => {
        setupFetchMock();
        await render(<CurrencyConverter />);
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const fromSelect = document.getElementById('from')!;
        fireEvent(fromSelect, 'change', { target: { value: 'EUR' } });
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const result = getByText('30271.74');
        expect(result).not.toBeNull();
        teardownFetchMock();
    });

    it('swaps currencies and recalculates', async () => {
        setupFetchMock();
        await render(<CurrencyConverter />);
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const swapButton = document.querySelector('button[aria-label="Swap currencies"]')!;
        fireEvent(swapButton, 'click');
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const result = getByText('0.36');
        expect(result).not.toBeNull();
        teardownFetchMock();
    });

    it('displays an error if API fetch fails', async () => {
        setupFetchMock(false); // Make fetch fail
        await render(<CurrencyConverter />);
        await act(async () => { await new Promise(resolve => setTimeout(resolve, 10)); });
        const error = getByText(/Could not fetch live rates/);
        expect(error).not.toBeNull();
        teardownFetchMock();
    });
});
