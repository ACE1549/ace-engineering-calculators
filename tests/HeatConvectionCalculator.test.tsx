import React from 'react';
import { HeatConvectionCalculator } from '../components/calculators/HeatConvectionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runHeatConvectionCalculatorTests = () => describe('HeatConvectionCalculator', () => {
    
    it('calculates heat transfer correctly', async () => {
        await render(<HeatConvectionCalculator />);
        fireEvent(getByLabelText(/Convection Coefficient/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Surface Area/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/Surface Temperature/), 'change', { target: { value: '350' } });
        fireEvent(getByLabelText(/Fluid Temperature/), 'change', { target: { value: '300' } });
        
        // Q = 10 * 5 * (350 - 300) = 2500
        expect(getByText(/2500.0000/).textContent).toContain('2500.0000');
    });
});
