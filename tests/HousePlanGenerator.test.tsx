import React from 'react';
import { HousePlanGenerator } from '../components/calculators/HousePlanGenerator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runHousePlanGeneratorTests = () => describe('HousePlanGenerator', () => {
    it('calculates initial area and USD cost correctly', async () => {
        await render(<HousePlanGenerator />);
        // Default plot: 10x15 = 150 m²
        // Built-up: 84 m²
        // Cost (USD-Midwest) = 84 * (1615 + 430 + 377 + 861) = 84 * 3283 = 275,772

        expect(getByText('150.00 m²').textContent).toBe('150.00 m²');
        expect(getByText('84.00 m²').textContent).toBe('84.00 m²');
        expect(getByText('$ 275,772.00')).not.toBeNull();
    });
    
    it('updates cost when currency is changed to PKR', async () => {
        await render(<HousePlanGenerator />);
        const currencySelector = getByLabelText('Currency:');
        fireEvent(currencySelector, 'change', { target: { value: 'PKR' } });

        // Built-up: 84 m²
        // Cost (PKR-Lahore) = 84 * (30138 + 5382 + 4844 + 23680) = 84 * 64044 = 5,379,696
        expect(getByText('Rs. 5,379,696.00')).not.toBeNull();
    });

    it('updates plot area when units are changed to feet', async () => {
        await render(<HousePlanGenerator />);
        const plotWidthInput = getByLabelText('Plot Width');
        const plotLengthInput = getByLabelText('Plot Length');
        
        // There are two identical selects, one for width and one for length
        const unitSelectors = document.querySelectorAll('select[value="meters"]');
        
        fireEvent(plotWidthInput, 'change', { target: { value: '50' } });
        fireEvent(plotLengthInput, 'change', { target: { value: '100' } });
        fireEvent(unitSelectors[0], 'change', { target: { value: 'feet' } });
        
        // New plot area: (50 * 0.3048) x (100 * 0.3048) = 15.24 * 30.48 = 464.51 m²
        expect(getByText(/464.52 m²/)).not.toBeNull(); // toFixed(2) rounds up
    });
    
    it('shows a warning when built-up area exceeds plot area', async () => {
        await render(<HousePlanGenerator />);
        const drawingRoomWidthInput = document.querySelector('input[value="5"]') as HTMLInputElement;
        fireEvent(drawingRoomWidthInput, 'change', { target: { value: '20' } });
        const drawingRoomLengthInput = document.querySelector('input[value="6"]') as HTMLInputElement;
        fireEvent(drawingRoomLengthInput, 'change', { target: { value: '10' } });

        // Original built-up = 84. Original drawing room = 30. New drawing room = 200.
        // New total = 84 - 30 + 200 = 254. Plot = 150.
        expect(getByText('254.00 m²').textContent).toBe('254.00 m²');
        expect(getByText('Warning: Built-up area exceeds plot area.')).not.toBeNull();
    });
});