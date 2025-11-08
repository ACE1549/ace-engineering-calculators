import React from 'react';
import { BeamDeflectionCalculator } from '../components/calculators/BeamDeflectionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runBeamDeflectionCalculatorTests = () => describe('BeamDeflectionCalculator', () => {
    
    it('calculates deflection correctly', async () => {
        await render(<BeamDeflectionCalculator />);
        fireEvent(getByLabelText(/Load/), 'change', { target: { value: '10000' } });
        fireEvent(getByLabelText(/Beam Length/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/Modulus of Elasticity/), 'change', { target: { value: '200' } }); // Steel
        fireEvent(getByLabelText(/Moment of Inertia/), 'change', { target: { value: '8.7e6' } });
        
        // P = 10000 N, L = 5 m, E = 200e9 Pa, I = 8.7e-6 m^4
        // d = (10000 * 5^3) / (48 * 200e9 * 8.7e-6) = 0.01495 m = 14.95 mm
        expect(getByText(/14.9501/).textContent).toContain('14.9501');
    });
});
