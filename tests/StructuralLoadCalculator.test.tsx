import React from 'react';
import { StructuralLoadCalculator } from '../components/calculators/StructuralLoadCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runStructuralLoadCalculatorTests = () => describe('StructuralLoadCalculator', () => {
    it('calculates correctly with default values', async () => {
        await render(<StructuralLoadCalculator />);
        // Defaults: 1500kg roof, 100kg load, 4 pillars, medium soil
        
        expect(getByText('1600.00').textContent).toContain('1600.00'); // Total Load
        expect(getByText('400.00').textContent).toContain('400.00'); // Load per Pillar
        expect(getByText('0.157').textContent).toContain('0.157'); // Required Area
        expect(getByText('39.62 x 39.62').textContent).toContain('39.62 x 39.62'); // Pillar Dimensions
        expect(getByText('1.00').textContent).toContain('1.00'); // Foundation Depth
    });

    it('recalculates when changing soil type to soft', async () => {
        await render(<StructuralLoadCalculator />);
        const soilSelect = getByLabelText('Soil Bearing Strata');

        fireEvent(soilSelect, 'change', { target: { value: 'soft' } });
        
        expect(getByText('0.392').textContent).toContain('0.392'); // Required Area
        expect(getByText('62.64 x 62.64').textContent).toContain('62.64 x 62.64'); // Pillar Dimensions
        expect(getByText('1.50').textContent).toContain('1.50'); // Foundation Depth
    });

    it('recalculates when changing number of pillars', async () => {
        await render(<StructuralLoadCalculator />);
        const pillarsInput = getByLabelText('Number of Support Pillars');

        fireEvent(pillarsInput, 'change', { target: { value: '6' } });
        
        expect(getByText('266.67').textContent).toContain('266.67'); // Load per Pillar
        expect(getByText('0.105').textContent).toContain('0.105'); // Required Area
        expect(getByText('32.35 x 32.35').textContent).toContain('32.35 x 32.35'); // Pillar Dimensions
    });
});
