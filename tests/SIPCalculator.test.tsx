import React from 'react';
import { SIPCalculator } from '../components/calculators/SIPCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runSIPCalculatorTests = () => describe('SIPCalculator', () => {
    it('calculates future value, total investment, and interest correctly', async () => {
        await render(<SIPCalculator />);
        const monthlyInput = getByLabelText('Monthly Investment');
        const rateInput = getByLabelText('Expected Annual Return');
        const yearsInput = getByLabelText('Investment Duration');
        
        fireEvent(monthlyInput, 'change', { target: { value: '1000' } });
        fireEvent(rateInput, 'change', { target: { value: '12' } });
        fireEvent(yearsInput, 'change', { target: { value: '5' } });

        // Expected values:
        // Total Invested = 1000 * 5 * 12 = 60,000
        // Future Value (M) ≈ 82,486.72
        // Interest Earned = 82,486.72 - 60,000 = 22,486.72

        const fvResult = getByText(/\$ 82,486.72/);
        const investedResult = getByText(/\$ 60,000.00/);
        const interestResult = getByText(/\$ 22,486.72/);

        expect(fvResult).not.toBeNull();
        expect(investedResult).not.toBeNull();
        expect(interestResult).not.toBeNull();
    });
    
    it('handles a zero return rate correctly', async () => {
        await render(<SIPCalculator />);
        const monthlyInput = getByLabelText('Monthly Investment');
        const rateInput = getByLabelText('Expected Annual Return');
        const yearsInput = getByLabelText('Investment Duration');
        
        fireEvent(monthlyInput, 'change', { target: { value: '500' } });
        fireEvent(rateInput, 'change', { target: { value: '0' } });
        fireEvent(yearsInput, 'change', { target: { value: '10' } });

        // With 0% return, FV should equal Total Invested
        // Total Invested = 500 * 10 * 12 = 60,000
        const fvResult = getByText(/\$ 60,000.00/);
        const investedResult = getByText(/\$ 60,000.00/);
        const interestResult = getByText(/\$ 0.00/);

        // There will be two elements with "$ 60,000.00", which is correct.
        expect(fvResult).not.toBeNull();
        expect(investedResult).not.toBeNull();
        expect(interestResult).not.toBeNull();
    });

    it('shows an error for negative investment amount', async () => {
        await render(<SIPCalculator />);
        const monthlyInput = getByLabelText('Monthly Investment');
        fireEvent(monthlyInput, 'change', { target: { value: '-100' } });
        
        const error = getByText('Must be a non-negative number');
        expect(error).not.toBeNull();
        expect(queryByText(/Future Value/)).toBeNull();
    });

    it('does not calculate if an input is missing', async () => {
        await render(<SIPCalculator />);
        const monthlyInput = getByLabelText('Monthly Investment');
        fireEvent(monthlyInput, 'change', { target: { value: '' } });
        
        expect(queryByText(/Future Value/)).toBeNull();
    });
});
