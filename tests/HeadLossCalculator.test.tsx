import React from 'react';
import { HeadLossCalculator } from '../components/calculators/HeadLossCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runHeadLossCalculatorTests = () => describe('HeadLossCalculator', () => {
    
    it('calculates head loss correctly', async () => {
        await render(<HeadLossCalculator />);
        fireEvent(getByLabelText(/Darcy Friction Factor/), 'change', { target: { value: '0.02' } });
        fireEvent(getByLabelText(/Pipe Length/), 'change', { target: { value: '100' } });
        fireEvent(getByLabelText(/Pipe Diameter/), 'change', { target: { value: '0.1' } });
        fireEvent(getByLabelText(/Flow Velocity/), 'change', { target: { value: '2' } });

        // h_f = 0.02 * (100 / 0.1) * (2^2 / (2 * 9.81)) = 4.077
        expect(getByText(/4.0775/).textContent).toContain('4.0775');
    });
});
