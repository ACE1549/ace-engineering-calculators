import React from 'react';
import { FlowRateCalculator } from '../components/calculators/FlowRateCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runFlowRateCalculatorTests = () => describe('FlowRateCalculator', () => {
    
    it('calculates flow rate correctly in m³/s', async () => {
        await render(<FlowRateCalculator />);
        fireEvent(getByLabelText(/Cross-sectional Area/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Fluid Velocity/), 'change', { target: { value: '5' } });
        
        // 2 m² * 5 m/s = 10 m³/s
        expect(getByText(/10.0000/).textContent).toContain('10.0000');
    });

    it('calculates and converts to L/s correctly', async () => {
        await render(<FlowRateCalculator />);
        fireEvent(getByLabelText(/Cross-sectional Area/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Fluid Velocity/), 'change', { target: { value: '5' } });

        // Click the 'L/s' button in the segmented control
        fireEvent(getByText('L/s'), 'click');
        
        // 10 m³/s = 10000 L/s
        expect(getByText(/10000.0000/).textContent).toContain('10000.0000');
    });

    it('handles different input units correctly', async () => {
        await render(<FlowRateCalculator />);
        
        // Click 'cm²' and 'ft/s'
        fireEvent(getByText('cm²'), 'click');
        fireEvent(getByText('ft/s'), 'click');
        
        fireEvent(getByLabelText(/Cross-sectional Area/), 'change', { target: { value: '100' } }); // 0.01 m²
        fireEvent(getByLabelText(/Fluid Velocity/), 'change', { target: { value: '10' } });      // 3.048 m/s
        
        // 0.01 m² * 3.048 m/s = 0.03048 m³/s
        expect(getByText(/0.0305/).textContent).toContain('0.0305');
    });
});
