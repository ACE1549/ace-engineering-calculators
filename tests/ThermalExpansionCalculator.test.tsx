import React from 'react';
import { ThermalExpansionCalculator } from '../components/calculators/ThermalExpansionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runThermalExpansionCalculatorTests = () => describe('ThermalExpansionCalculator', () => {
    
    it('calculates expansion correctly', async () => {
        await render(<ThermalExpansionCalculator />);
        fireEvent(getByLabelText(/Initial Length/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Coefficient/), 'change', { target: { value: '12' } }); // 12e-6
        fireEvent(getByLabelText(/Change in Temperature/), 'change', { target: { value: '100' } });
        
        // ΔL = 12e-6 * 10 * 100 = 0.012 m = 12 mm
        // L = 10 + 0.012 = 10.012 m
        expect(getByText(/12.0000/).textContent).toContain('12.0000'); // ΔL in mm
        expect(getByText(/10.0120/).textContent).toContain('10.0120'); // L in m
    });
});
