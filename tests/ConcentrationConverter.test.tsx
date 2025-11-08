
import React from 'react';
import { ConcentrationConverter } from '../components/converters/ConcentrationConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runConcentrationConverterTests = () => describe('ConcentrationConverter', () => {
    it('converts molar to millimolar correctly', async () => {
        await render(<ConcentrationConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1000.00');
    });
    
    it('converts micromolar to molar', async () => {
        await render(<ConcentrationConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'micromolar' } });
        fireEvent(toSelect, 'change', { target: { value: 'molar' } });
        fireEvent(fromInput, 'change', { target: { value: '500000' } });
        
        expect(toInput.value).toBe('0.500000');
    });
});
