
import React from 'react';
import { ForceConverter } from '../components/converters/ForceConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runForceConverterTests = () => describe('ForceConverter', () => {
    it('converts newtons to lbf correctly', async () => {
        await render(<ForceConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('22.4809');
    });
    
    it('converts kgf to newtons', async () => {
        await render(<ForceConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'kgf' } });
        fireEvent(toSelect, 'change', { target: { value: 'newton' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('9.80665');
    });
});
