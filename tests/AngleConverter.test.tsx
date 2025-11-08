
import React from 'react';
import { AngleConverter } from '../components/converters/AngleConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runAngleConverterTests = () => describe('AngleConverter', () => {
    it('converts degrees to radians correctly', async () => {
        await render(<AngleConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toContain('3.14159');
    });
    
    it('converts turns to gradians', async () => {
        await render(<AngleConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'turn' } });
        fireEvent(toSelect, 'change', { target: { value: 'gradian' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('400.000');
    });
});
