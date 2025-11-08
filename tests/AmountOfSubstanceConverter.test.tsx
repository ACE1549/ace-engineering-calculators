
import React from 'react';
import { AmountOfSubstanceConverter } from '../components/converters/AmountOfSubstanceConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runAmountOfSubstanceConverterTests = () => describe('AmountOfSubstanceConverter', () => {
    it('converts mol to mmol correctly', async () => {
        await render(<AmountOfSubstanceConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1000.00');
    });
    
    it('converts kmol to mol', async () => {
        await render(<AmountOfSubstanceConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'kmol' } });
        fireEvent(toSelect, 'change', { target: { value: 'mol' } });
        fireEvent(fromInput, 'change', { target: { value: '0.5' } });
        
        expect(toInput.value).toBe('500.000');
    });
});
