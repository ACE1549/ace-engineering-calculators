import React from 'react';
import { AdditionSubtractionCalculator } from '../components/calculators/AdditionSubtractionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runAdditionSubtractionCalculatorTests = () => describe('AdditionSubtractionCalculator', () => {
    
    it('adds two numbers correctly', async () => {
        await render(<AdditionSubtractionCalculator />);
        fireEvent(getByLabelText('Number 1'), 'change', { target: { value: '123' } });
        fireEvent(getByLabelText('Number 2'), 'change', { target: { value: '456' } });
        fireEvent(getByText('Add (+)'), 'click');
        expect(getByText(/123 \+ 456 = 579/)).not.toBeNull();
    });

    it('subtracts two numbers correctly', async () => {
        await render(<AdditionSubtractionCalculator />);
        fireEvent(getByLabelText('Number 1'), 'change', { target: { value: '1000' } });
        fireEvent(getByLabelText('Number 2'), 'change', { target: { value: '101' } });
        fireEvent(getByText('Subtract (-)'), 'click');
        expect(getByText(/1000 - 101 = 899/)).not.toBeNull();
    });
});
