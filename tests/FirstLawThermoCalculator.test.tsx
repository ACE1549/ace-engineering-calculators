import React from 'react';
import { FirstLawThermoCalculator } from '../components/calculators/FirstLawThermoCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runFirstLawThermoCalculatorTests = () => describe('FirstLawThermoCalculator', () => {
    
    it('calculates Heat Added (Q) correctly', async () => {
        await render(<FirstLawThermoCalculator />);
        fireEvent(getByLabelText(/Change in Internal Energy/), 'change', { target: { value: '100' } });
        fireEvent(getByLabelText(/Work Done/), 'change', { target: { value: '50' } });
        // Q = 100 + 50 = 150
        expect(getByText(/150.0000/).textContent).toContain('150.0000');
    });

    it('calculates Change in Internal Energy (ΔU) correctly', async () => {
        await render(<FirstLawThermoCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'DeltaU' } });

        fireEvent(getByLabelText(/Heat Added/), 'change', { target: { value: '200' } });
        fireEvent(getByLabelText(/Work Done/), 'change', { target: { value: '75' } });
        // ΔU = 200 - 75 = 125
        expect(getByText(/125.0000/).textContent).toContain('125.0000');
    });
    
    it('calculates Work Done (W) correctly', async () => {
        await render(<FirstLawThermoCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'W' } });

        fireEvent(getByLabelText(/Heat Added/), 'change', { target: { value: '300' } });
        fireEvent(getByLabelText(/Change in Internal Energy/), 'change', { target: { value: '120' } });
        // W = 300 - 120 = 180
        expect(getByText(/180.0000/).textContent).toContain('180.0000');
    });
});
