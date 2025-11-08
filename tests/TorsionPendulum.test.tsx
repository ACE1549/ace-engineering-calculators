import React from 'react';
import { TorsionPendulum } from '../components/calculators/physics/TorsionPendulum';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTorsionPendulumTests = () => describe('TorsionPendulum', () => {
    
    it('calculates period and frequency correctly', async () => {
        await render(<TorsionPendulum />);
        fireEvent(getByLabelText(/Moment of Inertia/), 'change', { target: { value: '0.5' } });
        fireEvent(getByLabelText(/Torsion Constant/), 'change', { target: { value: '2' } });
        
        // T = 2*pi * sqrt(0.5/2) = pi = 3.14159
        // f = 1/T = 0.318
        expect(getByText(/Period/).nextElementSibling?.textContent).toContain('3.1416');
        expect(getByText(/Frequency/).nextElementSibling?.textContent).toContain('0.3183');
    });
});
