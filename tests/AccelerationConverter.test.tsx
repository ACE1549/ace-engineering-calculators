
import React from 'react';
import { AccelerationConverter } from '../components/converters/AccelerationConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runAccelerationConverterTests = () => describe('AccelerationConverter', () => {
    it('converts m/s² to g correctly', async () => {
        await render(<AccelerationConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1.00034');
    });
    
    it('converts ft/s² to m/s²', async () => {
        await render(<AccelerationConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'fts2' } });
        fireEvent(toSelect, 'change', { target: { value: 'ms2' } });
        fireEvent(fromInput, 'change', { target: { value: '10' } });
        
        expect(toInput.value).toBe('3.04800');
    });
});
