import React from 'react';
import { ConcreteVolumeCalculator } from '../components/calculators/ConcreteVolumeCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runConcreteVolumeCalculatorTests = () => describe('ConcreteVolumeCalculator', () => {
    it('calculates volume correctly with metric units', async () => {
        await render(<ConcreteVolumeCalculator />);
        const lengthInput = getByLabelText('Length');
        const widthInput = getByLabelText('Width');
        const heightInput = getByLabelText('Height / Depth');
        
        fireEvent(lengthInput, 'change', { target: { value: '10' } });
        fireEvent(widthInput, 'change', { target: { value: '5' } });
        fireEvent(heightInput, 'change', { target: { value: '0.2' } });

        const result = getByText(/10.0000/);
        expect(result.textContent).toContain('10.0000');
        expect(getByText('m³').textContent).toContain('m³');
    });

    it('calculates volume correctly with imperial units', async () => {
        await render(<ConcreteVolumeCalculator />);
        
        const lengthInput = getByLabelText('Length');
        const widthInput = getByLabelText('Width');
        const heightInput = getByLabelText('Height / Depth');
        
        const lengthUnitSelect = document.getElementById('lengthUnit') as HTMLSelectElement;
        const widthUnitSelect = document.getElementById('widthUnit') as HTMLSelectElement;
        const heightUnitSelect = document.getElementById('heightUnit') as HTMLSelectElement;

        fireEvent(lengthUnitSelect, 'change', { target: { value: 'feet' } });
        fireEvent(widthUnitSelect, 'change', { target: { value: 'feet' } });
        fireEvent(heightUnitSelect, 'change', { target: { value: 'feet' } });
        
        fireEvent(lengthInput, 'change', { target: { value: '12' } });
        fireEvent(widthInput, 'change', { target: { value: '10' } });
        fireEvent(heightInput, 'change', { target: { value: '0.5' } });

        // Result should first appear in default m³
        const resultM3 = getByText(/1.6990/);
        expect(resultM3.textContent).toContain('1.6990');
        expect(getByText('m³')).not.toBeNull();
        
        // Now change output unit to ft³
        const outputUnitSelect = document.querySelector('select[value="cubic_meters"]')!;
        fireEvent(outputUnitSelect, 'change', { target: { value: 'cubic_feet' } });
        
        const resultFt3 = getByText(/60.0000/);
        expect(resultFt3.textContent).toContain('60.0000');
        expect(getByText('ft³')).not.toBeNull();
    });

    it('does not show result for invalid input (zero)', async () => {
        await render(<ConcreteVolumeCalculator />);
        const lengthInput = getByLabelText('Length');
        fireEvent(lengthInput, 'change', { target: { value: '0' } });

        expect(queryByText(/Calculated Volume/)).toBeNull();
    });

    it('does not show result for missing input', async () => {
        await render(<ConcreteVolumeCalculator />);
        const lengthInput = getByLabelText('Length');
        fireEvent(lengthInput, 'change', { target: { value: '10' } });
        
        const widthInput = getByLabelText('Width');
        fireEvent(widthInput, 'change', { target: { value: '5' } });
        
        expect(queryByText(/Calculated Volume/)).toBeNull();
    });
});