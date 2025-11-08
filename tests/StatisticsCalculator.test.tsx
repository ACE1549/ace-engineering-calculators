import React from 'react';
import { StatisticsCalculator } from '../components/calculators/StatisticsCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runStatisticsCalculatorTests = () => describe('StatisticsCalculator', () => {
    
    it('calculates all stats correctly for a simple dataset', async () => {
        await render(<StatisticsCalculator />);
        const textarea = getByLabelText(/Enter numbers/);
        fireEvent(textarea, 'change', { target: { value: '1, 2, 3, 4, 5' } });
        
        expect(getByText(/Count/).nextElementSibling?.textContent).toBe('5');
        expect(getByText(/Mean/).nextElementSibling?.textContent).toBe('3.0000');
        expect(getByText(/Median/).nextElementSibling?.textContent).toBe('3.0000');
        expect(getByText(/Mode/).nextElementSibling?.textContent).toBe('1, 2, 3, 4, 5');
        expect(getByText(/Variance/).nextElementSibling?.textContent).toBe('2.0000');
        expect(getByText(/Standard Deviation/).nextElementSibling?.textContent).toBe('1.4142');
    });

    it('calculates stats correctly with repeated numbers and different separators', async () => {
        await render(<StatisticsCalculator />);
        const textarea = getByLabelText(/Enter numbers/);
        fireEvent(textarea, 'change', { target: { value: '10 20 10 30' } });

        expect(getByText(/Count/).nextElementSibling?.textContent).toBe('4');
        expect(getByText(/Mean/).nextElementSibling?.textContent).toBe('17.5000');
        expect(getByText(/Median/).nextElementSibling?.textContent).toBe('15.0000'); // (10+20)/2
        expect(getByText(/Mode/).nextElementSibling?.textContent).toBe('10');
        expect(getByText(/Variance/).nextElementSibling?.textContent).toBe('68.7500');
        expect(getByText(/Standard Deviation/).nextElementSibling?.textContent).toBe('8.2916');
    });
});
