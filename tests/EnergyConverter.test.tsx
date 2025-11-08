
import React from 'react';
import { EnergyConverter } from '../components/converters/EnergyConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runEnergyConverterTests = () => describe('EnergyConverter', () => {
    it('converts joules to kilojoules correctly', async () => {
        await render(<EnergyConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1.00000');
    });
    
    it('converts kcal to BTU', async () => {
        await render(<EnergyConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'kilocalorie' } });
        fireEvent(toSelect, 'change', { target: { value: 'btu' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('3.96567');
    });
});
