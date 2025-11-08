import React from 'react';
import { InflationCalculator } from '../components/calculators/InflationCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runInflationCalculatorTests = () => describe('InflationCalculator', () => {
    it('calculates future value and purchasing power lost correctly', async () => {
        await render(<InflationCalculator />);
        const amountInput = getByLabelText('Initial Amount');
        const rateInput = getByLabelText('Annual Inflation Rate');
        const yearsInput = getByLabelText('Number of Years');
        
        fireEvent(amountInput, 'change', { target: { value: '1000' } });
        fireEvent(rateInput, 'change', { target: { value: '5' } });
        fireEvent(yearsInput, 'change', { target: { value: '10' } });

        // FV = 1000 * (1 + 0.05)^10 = 1628.89
        // Lost = 1628.89 - 1000 = 628.89
        const fvResult = getByText(/\$ 1,628.89/);
        const lostResult = getByText(/\$ 628.89/);

        expect(fvResult).not.toBeNull();
        expect(lostResult).not.toBeNull();
    });

    it('handles zero inflation rate', async () => {
        await render(<InflationCalculator />);
        const amountInput = getByLabelText('Initial Amount');
        const rateInput = getByLabelText('Annual Inflation Rate');
        const yearsInput = getByLabelText('Number of Years');
        
        fireEvent(amountInput, 'change', { target: { value: '500' } });
        fireEvent(rateInput, 'change', { target: { value: '0' } });
        fireEvent(yearsInput, 'change', { target: { value: '20' } });

        const fvResult = getByText(/\$ 500.00/);
        const lostResult = getByText(/\$ 0.00/);

        expect(fvResult).not.toBeNull();
        expect(lostResult).not.toBeNull();
    });

    it('shows an error for negative years', async () => {
        await render(<InflationCalculator />);
        const yearsInput = getByLabelText('Number of Years');
        fireEvent(yearsInput, 'change', { target: { value: '-5' } });
        
        const error = getByText('Must be a positive integer');
        expect(error).not.toBeNull();
        expect(queryByText(/Future Value/)).toBeNull();
    });
    
    it('shows an error for non-integer years', async () => {
        await render(<InflationCalculator />);
        const yearsInput = getByLabelText('Number of Years');
        fireEvent(yearsInput, 'change', { target: { value: '5.5' } });
        
        const error = getByText('Must be a positive integer');
        expect(error).not.toBeNull();
        expect(queryByText(/Future Value/)).toBeNull();
    });

    it('does not calculate if an input is missing', async () => {
        await render(<InflationCalculator />);
        const amountInput = getByLabelText('Initial Amount');
        fireEvent(amountInput, 'change', { target: { value: '' } });
        
        expect(queryByText(/Future Value/)).toBeNull();
    });
});
