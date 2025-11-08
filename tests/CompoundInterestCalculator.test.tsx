import React from 'react';
import { CompoundInterestCalculator } from '../components/calculators/CompoundInterestCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runCompoundInterestCalculatorTests = () => describe('CompoundInterestCalculator', () => {
    
    it('calculates interest correctly with monthly compounding', async () => {
        await render(<CompoundInterestCalculator />);
        fireEvent(getByLabelText(/Principal Amount/), 'change', { target: { value: '10000' } });
        fireEvent(getByLabelText(/Annual Interest Rate/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/Number of Years/), 'change', { target: { value: '10' } });
        
        // A = 10000 * (1 + 0.05/12)^(12*10) = 16470.09
        // Interest = 6470.09
        expect(getByText(/\$ 16,470.09/)).not.toBeNull();
        expect(getByText(/\$ 6,470.09/)).not.toBeNull();
    });

    it('calculates interest correctly with annual compounding', async () => {
        await render(<CompoundInterestCalculator />);
        fireEvent(getByLabelText(/Principal Amount/), 'change', { target: { value: '10000' } });
        fireEvent(getByLabelText(/Annual Interest Rate/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/Number of Years/), 'change', { target: { value: '10' } });
        
        const compoundingSelect = document.querySelector('select[id="times"]')!;
        fireEvent(compoundingSelect, 'change', { target: { value: '1' } });
        
        // A = 10000 * (1 + 0.05/1)^(1*10) = 16288.95
        // Interest = 6288.95
        expect(getByText(/\$ 16,288.95/)).not.toBeNull();
        expect(getByText(/\$ 6,288.95/)).not.toBeNull();
    });
});
