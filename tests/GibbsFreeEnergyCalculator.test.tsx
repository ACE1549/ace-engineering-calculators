import React from 'react';
import { GibbsFreeEnergyCalculator } from '../components/calculators/chemistry/GibbsFreeEnergyCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runGibbsFreeEnergyCalculatorTests = () => describe('GibbsFreeEnergyCalculator', () => {
    
    it('calculates a spontaneous reaction', async () => {
        await render(<GibbsFreeEnergyCalculator />);
        fireEvent(getByLabelText(/Enthalpy/), 'change', { target: { value: '-92.2' } }); // Haber process
        fireEvent(getByLabelText(/Entropy/), 'change', { target: { value: '-198.7' } });
        fireEvent(getByLabelText(/Temperature/), 'change', { target: { value: '298' } });
        
        // dG = -92.2 - 298 * (-198.7/1000) = -32.99
        expect(getByText(/Gibbs Free Energy/).nextElementSibling?.textContent).toContain('-32.997');
        expect(getByText(/Spontaneity/).nextElementSibling?.textContent).toContain('Spontaneous');
    });

    it('calculates a non-spontaneous reaction', async () => {
        await render(<GibbsFreeEnergyCalculator />);
        fireEvent(getByLabelText(/Enthalpy/), 'change', { target: { value: '180.5' } }); // N2+O2 -> 2NO
        fireEvent(getByLabelText(/Entropy/), 'change', { target: { value: '24.9' } });
        fireEvent(getByLabelText(/Temperature/), 'change', { target: { value: '298' } });
        
        // dG = 180.5 - 298 * (24.9/1000) = 173.07
        expect(getByText(/Gibbs Free Energy/).nextElementSibling?.textContent).toContain('173.075');
        expect(getByText(/Spontaneity/).nextElementSibling?.textContent).toContain('Non-spontaneous');
    });
});
