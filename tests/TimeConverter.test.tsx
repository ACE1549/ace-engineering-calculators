
import React from 'react';
import { TimeConverter } from '../components/converters/TimeConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runTimeConverterTests = () => describe('TimeConverter', () => {
    it('converts days to hours correctly', async () => {
        await render(<TimeConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('24.0000');
    });
    
    it('converts years to seconds', async () => {
        await render(<TimeConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'year' } });
        fireEvent(toSelect, 'change', { target: { value: 'second' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('31536000');
    });
});
