import React from 'react';
import { CarnotEfficiencyCalculator } from '../components/calculators/CarnotEfficiencyCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runCarnotEfficiencyCalculatorTests = () => describe('CarnotEfficiencyCalculator', () => {
    
    it('calculates efficiency correctly', async () => {
        await render(<CarnotEfficiencyCalculator />);
        fireEvent(getByLabelText(/Cold Reservoir/), 'change', { target: { value: '300' } });
        fireEvent(getByLabelText(/Hot Reservoir/), 'change', { target: { value: '600' } });
        
        // (1 - 300/600) * 100 = 50%
        expect(getByText(/50.0000%/).textContent).toContain('50.0000%');
    });

    it('shows an error if TH <= TL', async () => {
        await render(<CarnotEfficiencyCalculator />);
        fireEvent(getByLabelText(/Cold Reservoir/), 'change', { target: { value: '500' } });
        fireEvent(getByLabelText(/Hot Reservoir/), 'change', { target: { value: '400' } });
        
        expect(getByText('Hot temp must be > Cold temp.')).not.toBeNull();
        expect(queryByText(/Maximum Efficiency/)).toBeNull();
    });
});
