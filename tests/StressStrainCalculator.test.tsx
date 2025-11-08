import React from 'react';
import { StressStrainCalculator } from '../components/calculators/StressStrainCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runStressStrainCalculatorTests = () => describe('StressStrainCalculator', () => {
    
    it('calculates Stress correctly', async () => {
        await render(<StressStrainCalculator />);
        fireEvent(getByText('Stress'), 'click');
        fireEvent(getByLabelText(/Force/), 'change', { target: { value: '1000' } });
        fireEvent(getByLabelText(/Area/), 'change', { target: { value: '10' } });
        
        // 1000 N / 10 mm² = 100 N/mm² = 100 MPa
        expect(getByText(/100.0000/).textContent).toContain('100.0000');
        expect(getByText(/MPa/).textContent).toContain('MPa');
    });

    it('calculates Strain correctly', async () => {
        await render(<StressStrainCalculator />);
        fireEvent(getByText('Strain'), 'click');
        fireEvent(getByLabelText(/Change in Length/), 'change', { target: { value: '0.1' } });
        fireEvent(getByLabelText(/Original Length/), 'change', { target: { value: '10' } });
        
        // 0.1 / 10 = 0.01
        expect(getByText(/0.0100/).textContent).toContain('0.0100');
    });

    it("calculates Young's Modulus correctly", async () => {
        await render(<StressStrainCalculator />);
        fireEvent(getByText('Modulus'), 'click');
        fireEvent(getByLabelText(/Stress/), 'change', { target: { value: '200' } });
        fireEvent(getByLabelText(/Strain/), 'change', { target: { value: '0.001' } });
        
        // 200 / 0.001 = 200000
        expect(getByText(/200000.0000/).textContent).toContain('200000.0000');
         expect(getByText(/GPa/).textContent).toContain('GPa');
    });
});
