import React from 'react';
import { IsotopeProperties } from '../components/calculators/chemistry/IsotopeProperties';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runIsotopePropertiesTests = () => describe('IsotopeProperties', () => {
    
    it('calculates properties for Carbon-14 correctly', async () => {
        await render(<IsotopeProperties />);
        fireEvent(getByLabelText(/Element Symbol/), 'change', { target: { value: 'C' } });
        fireEvent(getByLabelText(/Mass Number/), 'change', { target: { value: '14' } });
        
        // C has 6 protons/electrons. Neutrons = 14-6=8.
        expect(getByText('Protons').nextElementSibling?.textContent).toBe('6');
        expect(getByText('Neutrons').nextElementSibling?.textContent).toBe('8');
        expect(getByText('Electrons').nextElementSibling?.textContent).toBe('6');
    });

    it('calculates properties for Uranium-238 correctly', async () => {
        await render(<IsotopeProperties />);
        fireEvent(getByLabelText(/Element Symbol/), 'change', { target: { value: 'U' } });
        fireEvent(getByLabelText(/Mass Number/), 'change', { target: { value: '238' } });
        
        // U has 92 protons/electrons. Neutrons = 238-92=146.
        expect(getByText('Protons').nextElementSibling?.textContent).toBe('92');
        expect(getByText('Neutrons').nextElementSibling?.textContent).toBe('146');
        expect(getByText('Electrons').nextElementSibling?.textContent).toBe('92');
    });
});
