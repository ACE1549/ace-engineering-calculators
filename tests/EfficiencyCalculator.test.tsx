import React from 'react';
import { EfficiencyCalculator } from '../components/calculators/EfficiencyCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runEfficiencyCalculatorTests = () => describe('EfficiencyCalculator', () => {
    
    it('calculates efficiency correctly', async () => {
        await render(<EfficiencyCalculator />);
        fireEvent(getByLabelText(/Useful Energy/), 'change', { target: { value: '80' } });
        fireEvent(getByLabelText(/Total Energy/), 'change', { target: { value: '100' } });
        
        // (80 / 100) * 100 = 80%
        expect(getByText(/80.0000%/).textContent).toContain('80.0000%');
    });

    it('calculates efficiency over 100%', async () => {
        await render(<EfficiencyCalculator />);
        fireEvent(getByLabelText(/Useful Energy/), 'change', { target: { value: '120' } });
        fireEvent(getByLabelText(/Total Energy/), 'change', { target: { value: '100' } });
        
        // (120 / 100) * 100 = 120%
        expect(getByText(/120.0000%/).textContent).toContain('120.0000%');
    });
});
