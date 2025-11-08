import React from 'react';
import { CoalAnalysisCalculator } from '../components/calculators/CoalAnalysisCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runCoalAnalysisCalculatorTests = () => describe('CoalAnalysisCalculator', () => {
    
    const fillProximateInputs = (w0: string, w1: string, w2: string, w3: string, w4: string) => {
        fireEvent(getByLabelText(/W₀/), 'change', { target: { value: w0 } });
        fireEvent(getByLabelText(/W₁/), 'change', { target: { value: w1 } });
        fireEvent(getByLabelText(/W₂/), 'change', { target: { value: w2 } });
        fireEvent(getByLabelText(/W₃/), 'change', { target: { value: w3 } });
        fireEvent(getByLabelText(/W₄/), 'change', { target: { value: w4 } });
    };

    const fillUltimateInputs = (c: string, h: string, s: string, n: string) => {
        fireEvent(getByLabelText(/Carbon/), 'change', { target: { value: c } });
        fireEvent(getByLabelText(/Hydrogen/), 'change', { target: { value: h } });
        fireEvent(getByLabelText(/Sulphur/), 'change', { target: { value: s } });
        fireEvent(getByLabelText(/Nitrogen/), 'change', { target: { value: n } });
    };

    it('calculates Proximate Analysis correctly', async () => {
        await render(<CoalAnalysisCalculator />);
        // M = (2-1.8)/ (2-1) * 100 = 20%
        // A = (1.2-1) / (2-1) * 100 = 20%
        // VM = (1.8 - 1.5) / (2-1) * 100 = 30%
        // FC = 100 - (20 + 20 + 30) = 30%
        fillProximateInputs('1', '2', '1.8', '1.2', '1.5');
        
        expect(getByText(/Moisture \(M%\):/).nextElementSibling?.textContent).toBe('20.000%');
        expect(getByText(/Ash \(A%\):/).nextElementSibling?.textContent).toBe('20.000%');
        expect(getByText(/Volatile Matter \(VM%\):/).nextElementSibling?.textContent).toBe('30.000%');
        expect(getByText(/Fixed Carbon \(FC%\):/).nextElementSibling?.textContent).toBe('30.000%');
    });

    it('calculates Oxygen by difference', async () => {
        await render(<CoalAnalysisCalculator />);
        fillProximateInputs('1', '2', '1.8', '1.2', '1.5'); // Ash = 20%
        fillUltimateInputs('60', '5', '1', '1'); // C, H, S, N

        // O = 100 - (C+H+S+N+A) = 100 - (60+5+1+1+20) = 100 - 87 = 13%
        expect(getByText(/Oxygen \(O%\) by difference/).nextElementSibling?.textContent).toBe('13.000%');
    });

    it('calculates NCV from GCV', async () => {
        await render(<CoalAnalysisCalculator />);
        fillUltimateInputs('60', '5', '1', '1'); // H = 5%
        fireEvent(getByLabelText(/Gross Calorific Value/), 'change', { target: { value: '8000' } });

        // NCV = 8000 - 9 * (5/100) * 586 = 7736.3
        expect(getByText(/Net Calorific Value \(NCV\):/).nextElementSibling?.textContent).toBe('7736.300 kcal/kg');
    });

    it('converts kcal/kg to MJ/kg', async () => {
        await render(<CoalAnalysisCalculator />);
        fireEvent(getByLabelText(/Energy Value/), 'change', { target: { value: '1000' } });
        // 1000 / 239 = 4.184
        expect(getByText(/Converted Value:/).nextElementSibling?.textContent).toBe('4.184 MJ/kg');
    });
});
