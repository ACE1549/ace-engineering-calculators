import React from 'react';
import { ROICalculator } from '../components/calculators/ROICalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runROICalculatorTests = () => describe('ROICalculator', () => {
    it('calculates positive ROI correctly', async () => {
        await render(<ROICalculator />);
        const initialInput = getByLabelText('Initial Investment');
        const finalInput = getByLabelText('Final Value of Investment');
        
        fireEvent(initialInput, 'change', { target: { value: '10000' } });
        fireEvent(finalInput, 'change', { target: { value: '15000' } });

        const result = getByText(/50.00%/);
        expect(result.textContent).toContain('50.00%');
        expect(result.className).toContain('text-green-400');
    });

    it('calculates negative ROI correctly', async () => {
        await render(<ROICalculator />);
        const initialInput = getByLabelText('Initial Investment');
        const finalInput = getByLabelText('Final Value of Investment');
        
        fireEvent(initialInput, 'change', { target: { value: '10000' } });
        fireEvent(finalInput, 'change', { target: { value: '7500' } });

        const result = getByText(/-25.00%/);
        expect(result.textContent).toContain('-25.00%');
        expect(result.className).toContain('text-red-400');
    });

    it('shows an error for zero initial investment', async () => {
        await render(<ROICalculator />);
        const initialInput = getByLabelText('Initial Investment');
        fireEvent(initialInput, 'change', { target: { value: '0' } });
        
        const error = getByText('Must be positive');
        expect(error).not.toBeNull();
        expect(queryByText(/Return on Investment/)).toBeNull();
    });

    it('does not calculate if an input is missing', async () => {
        await render(<ROICalculator />);
        const initialInput = getByLabelText('Initial Investment');
        fireEvent(initialInput, 'change', { target: { value: '1000' } });
        
        expect(queryByText(/Return on Investment/)).toBeNull();
    });
});
