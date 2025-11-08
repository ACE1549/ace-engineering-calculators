import React from 'react';
import { TirePressureCalculator } from '../components/calculators/TirePressureCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTirePressureCalculatorTests = () => describe('TirePressureCalculator', () => {
    it('calculates correctly with default values (normal load)', async () => {
        await render(<TirePressureCalculator />);
        // Defaults: 32 PSI front, 32 PSI rear, normal load
        
        const results = document.querySelectorAll('.text-3xl');
        expect(results[0].textContent).toContain('32.0'); // Front
        expect(results[1].textContent).toContain('32.0'); // Rear
    });

    it('recalculates for light load', async () => {
        await render(<TirePressureCalculator />);
        const loadSelect = getByLabelText('Current Vehicle Load');
        fireEvent(loadSelect, 'change', { target: { value: 'light' } });
        
        const results = document.querySelectorAll('.text-3xl');
        expect(results[0].textContent).toContain('30.0'); // 32 - 2
        expect(results[1].textContent).toContain('30.0'); // 32 - 2
    });

    it('recalculates for heavy load', async () => {
        await render(<TirePressureCalculator />);
        const loadSelect = getByLabelText('Current Vehicle Load');
        fireEvent(loadSelect, 'change', { target: { value: 'heavy' } });
        
        const results = document.querySelectorAll('.text-3xl');
        expect(results[0].textContent).toContain('36.0'); // 32 + 4
        expect(results[1].textContent).toContain('38.0'); // 32 + 6
    });

    it('recalculates when base pressures are changed', async () => {
        await render(<TirePressureCalculator />);
        const frontInput = getByLabelText('Base Front Tire Pressure (PSI)');
        const rearInput = getByLabelText('Base Rear Tire Pressure (PSI)');
        const loadSelect = getByLabelText('Current Vehicle Load');

        fireEvent(frontInput, 'change', { target: { value: '35' } });
        fireEvent(rearInput, 'change', { target: { value: '38' } });
        fireEvent(loadSelect, 'change', { target: { value: 'heavy' } });
        
        const results = document.querySelectorAll('.text-3xl');
        expect(results[0].textContent).toContain('39.0'); // 35 + 4
        expect(results[1].textContent).toContain('44.0'); // 38 + 6
    });
});
