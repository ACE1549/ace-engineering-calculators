import React from 'react';
import { PressureConverter } from '../components/converters/PressureConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runPressureConverterTests = () => describe('PressureConverter', () => {
    it('converts bar to psi correctly', async () => {
        await render(<PressureConverter />); // Default is 1 bar
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('14.503770');
    });
    
    it('converts pascals to atmospheres', async () => {
        await render(<PressureConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'pascal' } });
        fireEvent(toSelect, 'change', { target: { value: 'atm' } });
        fireEvent(fromInput, 'change', { target: { value: '101325' } });
        
        expect(toInput.value).toBe('1');
    });
});
