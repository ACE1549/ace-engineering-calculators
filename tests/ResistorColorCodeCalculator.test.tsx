import React from 'react';
import { ResistorColorCodeCalculator } from '../components/calculators/ResistorColorCodeCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runResistorColorCodeCalculatorTests = () => describe('ResistorColorCodeCalculator', () => {
    it('calculates the default resistance correctly', async () => {
        await render(<ResistorColorCodeCalculator />); // Default: brown, black, red, gold
        const result = getByText(/1.00 kΩ/);
        expect(result.textContent).toContain('1.00 kΩ');
        expect(result.textContent).toContain('±5%');
    });

    it('calculates a different resistance value correctly', async () => {
        await render(<ResistorColorCodeCalculator />);
        const band1Select = getByLabelText('Band 1');
        const band2Select = getByLabelText('Band 2');
        const multiplierSelect = getByLabelText('Multiplier');
        const toleranceSelect = getByLabelText('Tolerance');

        fireEvent(band1Select, 'change', { target: { value: 'yellow' } }); // 4
        fireEvent(band2Select, 'change', { target: { value: 'violet' } }); // 7
        fireEvent(multiplierSelect, 'change', { target: { value: 'orange' } }); // 1k
        fireEvent(toleranceSelect, 'change', { target: { value: 'silver' } }); // 10%
        
        const result = getByText(/47.0 kΩ/);
        expect(result.textContent).toContain('47.0 kΩ');
        expect(result.textContent).toContain('±10%');
    });

     it('formats large resistance values correctly (MΩ)', async () => {
        await render(<ResistorColorCodeCalculator />);
        const band1Select = getByLabelText('Band 1');
        const band2Select = getByLabelText('Band 2');
        const multiplierSelect = getByLabelText('Multiplier');
        
        fireEvent(band1Select, 'change', { target: { value: 'green' } }); // 5
        fireEvent(band2Select, 'change', { target: { value: 'blue' } }); // 6
        fireEvent(multiplierSelect, 'change', { target: { value: 'green' } }); // 100k
        
        const result = getByText(/5.60 MΩ/);
        expect(result.textContent).toContain('5.60 MΩ');
    });
});