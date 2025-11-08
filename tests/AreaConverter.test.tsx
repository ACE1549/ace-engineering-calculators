
import React from 'react';
import { AreaConverter } from '../components/converters/AreaConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runAreaConverterTests = () => describe('AreaConverter', () => {
    it('converts hectares to acres correctly', async () => {
        await render(<AreaConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('2.47105');
    });
    
    it('converts sq_foot to sq_meter', async () => {
        await render(<AreaConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'sq_foot' } });
        fireEvent(toSelect, 'change', { target: { value: 'sq_meter' } });
        fireEvent(fromInput, 'change', { target: { value: '10.7639' } });
        
        expect(toInput.value).toBe('1.00000');
    });
});
