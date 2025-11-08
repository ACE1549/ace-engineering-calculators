import React from 'react';
import { HeatConductionCalculator } from '../components/calculators/HeatConductionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runHeatConductionCalculatorTests = () => describe('HeatConductionCalculator', () => {
    
    it('calculates heat transfer correctly', async () => {
        await render(<HeatConductionCalculator />);
        fireEvent(getByLabelText(/Thermal Conductivity/), 'change', { target: { value: '0.5' } });
        fireEvent(getByLabelText(/Cross-sectional Area/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Temperature 1/), 'change', { target: { value: '373' } });
        fireEvent(getByLabelText(/Temperature 2/), 'change', { target: { value: '273' } });
        fireEvent(getByLabelText(/Material Thickness/), 'change', { target: { value: '0.1' } });
        
        // Q = (0.5 * 2 * (373 - 273)) / 0.1 = 1000
        expect(getByText(/1000.0000/).textContent).toContain('1000.0000');
    });
});
