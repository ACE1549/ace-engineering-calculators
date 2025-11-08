import React from 'react';
import { ReynoldsNumberCalculator } from '../components/calculators/ReynoldsNumberCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runReynoldsNumberCalculatorTests = () => describe('ReynoldsNumberCalculator', () => {
    
    const fillInputs = (rho: string, v: string, D: string, mu: string) => {
        fireEvent(getByLabelText(/Fluid Density/), 'change', { target: { value: rho } });
        fireEvent(getByLabelText(/Flow Velocity/), 'change', { target: { value: v } });
        fireEvent(getByLabelText(/Pipe Diameter/), 'change', { target: { value: D } });
        fireEvent(getByLabelText(/Dynamic Viscosity/), 'change', { target: { value: mu } });
    };

    it('calculates for Laminar Flow', async () => {
        await render(<ReynoldsNumberCalculator />);
        fillInputs('1000', '0.1', '0.02', '0.001');
        // Re = (1000 * 0.1 * 0.02) / 0.001 = 2000
        expect(getByText(/2000.0/).textContent).toContain('2000.0');
        expect(getByText(/Laminar Flow/).className).toContain('text-green-400');
    });

    it('calculates for Transitional Flow', async () => {
        await render(<ReynoldsNumberCalculator />);
        fillInputs('1000', '0.3', '0.01', '0.001');
        // Re = (1000 * 0.3 * 0.01) / 0.001 = 3000
        expect(getByText(/3000.0/).textContent).toContain('3000.0');
        expect(getByText(/Transitional Flow/).className).toContain('text-yellow-400');
    });

    it('calculates for Turbulent Flow', async () => {
        await render(<ReynoldsNumberCalculator />);
        fillInputs('1000', '0.5', '0.01', '0.001');
        // Re = (1000 * 0.5 * 0.01) / 0.001 = 5000
        expect(getByText(/5000.0/).textContent).toContain('5000.0');
        expect(getByText(/Turbulent Flow/).className).toContain('text-red-400');
    });
});
