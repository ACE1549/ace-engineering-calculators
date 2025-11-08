import React from 'react';
import { MultiplicationDivisionCalculator } from '../components/calculators/MultiplicationDivisionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runMultiplicationDivisionCalculatorTests = () => describe('MultiplicationDivisionCalculator', () => {
    
    it('multiplies two numbers correctly', async () => {
        await render(<MultiplicationDivisionCalculator />);
        fireEvent(getByLabelText(/Number 1/), 'change', { target: { value: '12' } });
        fireEvent(getByLabelText(/Number 2/), 'change', { target: { value: '12' } });
        fireEvent(getByText(/Multiply/), 'click');
        expect(getByText(/12 × 12 = 144/)).not.toBeNull();
    });

    it('divides two numbers correctly', async () => {
        await render(<MultiplicationDivisionCalculator />);
        fireEvent(getByLabelText(/Dividend/), 'change', { target: { value: '144' } });
        fireEvent(getByLabelText(/Divisor/), 'change', { target: { value: '12' } });
        fireEvent(getByText(/Divide/), 'click');
        expect(getByText(/144 ÷ 12 = 12/)).not.toBeNull();
    });
    
    it('handles division by zero', async () => {
        await render(<MultiplicationDivisionCalculator />);
        fireEvent(getByLabelText(/Dividend/), 'change', { target: { value: '144' } });
        fireEvent(getByLabelText(/Divisor/), 'change', { target: { value: '0' } });
        fireEvent(getByText(/Divide/), 'click');
        expect(getByText('Cannot divide by zero.')).not.toBeNull();
    });
});
