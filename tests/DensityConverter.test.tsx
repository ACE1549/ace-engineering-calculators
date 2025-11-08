
import React from 'react';
import { DensityConverter } from '../components/converters/DensityConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runDensityConverterTests = () => describe('DensityConverter', () => {
    it('converts kg/m³ to g/cm³ correctly', async () => {
        await render(<DensityConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1.00000');
    });
    
    it('converts lb/ft³ to kg/m³', async () => {
        await render(<DensityConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'lb_ft3' } });
        fireEvent(toSelect, 'change', { target: { value: 'kg_m3' } });
        fireEvent(fromInput, 'change', { target: { value: '62.428' } });
        
        expect(toInput.value).toBe('1000.00');
    });
});
