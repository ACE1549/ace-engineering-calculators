
import React from 'react';
import { DensityCalculator } from '../components/calculators/DensityCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runDensityCalculatorTests = () => describe('DensityCalculator', () => {
    it('calculates density correctly', async () => {
        await render(<DensityCalculator />);
        const inputM = getByLabelText(/Mass/);
        const inputV = getByLabelText(/Volume/);
        
        fireEvent(inputM, 'change', { target: { value: '850' } });
        fireEvent(inputV, 'change', { target: { value: '1000' } });

        // 850 / 1000 = 0.85
        const result = getByText(/0.8500/);
        expect(result.textContent).toContain('0.8500');
    });
});
