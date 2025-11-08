import React from 'react';
import { ForceCalculator } from '../components/calculators/ForceCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runForceCalculatorTests = () => describe('ForceCalculator', () => {
    it('calculates force correctly', async () => {
        await render(<ForceCalculator />);
        const massInput = getByLabelText('Mass');
        const accelerationInput = getByLabelText('Acceleration');
        
        fireEvent(massInput, 'change', { target: { value: '100' } });
        fireEvent(accelerationInput, 'change', { target: { value: '9.81' } });

        const result = getByText(/981.0000/);
        expect(result.textContent).toContain('981.0000');
    });

    it('calculates with negative acceleration', async () => {
        await render(<ForceCalculator />);
        const massInput = getByLabelText('Mass');
        const accelerationInput = getByLabelText('Acceleration');
        
        fireEvent(massInput, 'change', { target: { value: '50' } });
        fireEvent(accelerationInput, 'change', { target: { value: '-5' } });
        
        const result = getByText(/-250.0000/);
        expect(result.textContent).toContain('-250.0000');
    });
    
    it('does not show result for missing input', async () => {
        await render(<ForceCalculator />);
        const massInput = getByLabelText('Mass');
        fireEvent(massInput, 'change', { target: { value: '100' } });
        
        expect(queryByText(/Calculated Force/)).toBeNull();
    });
});