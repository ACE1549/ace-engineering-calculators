import React from 'react';
import { SeriesParallelResistorCalculator } from '../components/calculators/SeriesParallelResistorCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runSeriesParallelResistorCalculatorTests = () => describe('SeriesParallelResistorCalculator', () => {
    
    it('calculates series resistance correctly', async () => {
        await render(<SeriesParallelResistorCalculator />);
        fireEvent(getByText('Series'), 'click');
        const textarea = getByLabelText('Resistor Values (Ω)');
        fireEvent(textarea, 'change', { target: { value: '100, 200, 300' } });
        
        // 100 + 200 + 300 = 600
        expect(getByText(/600.00/).textContent).toContain('600.00');
    });

    it('calculates parallel resistance correctly', async () => {
        await render(<SeriesParallelResistorCalculator />);
        fireEvent(getByText('Parallel'), 'click');
        const textarea = getByLabelText('Resistor Values (Ω)');
        fireEvent(textarea, 'change', { target: { value: '100, 100' } });
        
        // 1 / (1/100 + 1/100) = 50
        expect(getByText(/50.00/).textContent).toContain('50.00');
    });
});
