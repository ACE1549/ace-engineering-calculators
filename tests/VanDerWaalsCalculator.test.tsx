import React from 'react';
import { VanDerWaalsCalculator } from '../components/calculators/chemistry/VanDerWaalsCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runVanDerWaalsCalculatorTests = () => describe('VanDerWaalsCalculator', () => {
    
    it('calculates pressure for N2 at STP', async () => {
        await render(<VanDerWaalsCalculator />);
        // Default values are for 1 mol N2 at 22.4L and 273.15K (STP)
        // Ideal gas pressure would be 1 atm. Real should be slightly less.
        // P = (1*0.08206*273.15)/(22.4 - 1*0.0391) - (1.39 * 1^2)/22.4^2 = 0.9995 atm
        expect(getByText(/0.9995 atm/)).not.toBeNull();
    });

    it('calculates pressure for CO2', async () => {
        await render(<VanDerWaalsCalculator />);
        const gasSelect = document.querySelector('select')!;
        fireEvent(gasSelect, 'change', { target: { value: 'CO2' } });

        fireEvent(getByLabelText(/Moles/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Volume/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Temperature/), 'change', { target: { value: '300' } });

        // a=3.59, b=0.0427 for CO2
        // P = (2*0.08206*300)/(10 - 2*0.0427) - (3.59 * 2^2)/10^2 = 4.823 atm
        expect(getByText(/4.8229 atm/)).not.toBeNull();
    });
});
