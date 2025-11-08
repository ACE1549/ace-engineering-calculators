import React from 'react';
import { NumberWordConverter } from '../components/converters/WordToNumberConverter';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runWordToNumberConverterTests = () => describe('NumberWordConverter (Bidirectional)', () => {
    it('converts number to words on input change', async () => {
        await render(<NumberWordConverter />);
        const numberInput = getByLabelText('Number input') as HTMLInputElement;
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;
        
        fireEvent(numberInput, 'change', { target: { value: '2024' } });

        expect(wordsInput.value).toBe('two thousand twenty-four');
    });

    it('converts words to number on input change', async () => {
        await render(<NumberWordConverter />);
        const numberInput = getByLabelText('Number input') as HTMLInputElement;
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;
        
        fireEvent(wordsInput, 'change', { target: { value: 'ninety nine thousand one hundred one' } });

        expect(numberInput.value).toBe('99101');
    });

    it('handles complex number to word conversion', async () => {
        await render(<NumberWordConverter />);
        const numberInput = getByLabelText('Number input') as HTMLInputElement;
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;

        fireEvent(numberInput, 'change', { target: { value: '1043821' } });

        expect(wordsInput.value).toBe('one million forty-three thousand eight hundred twenty-one');
    });

    it('handles complex word to number conversion with hyphens', async () => {
        await render(<NumberWordConverter />);
        const numberInput = getByLabelText('Number input') as HTMLInputElement;
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;
        
        fireEvent(wordsInput, 'change', { target: { value: 'five hundred-thousand three' } });

        expect(numberInput.value).toBe('500003');
    });
    
    it('shows error on invalid word', async () => {
        await render(<NumberWordConverter />);
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;
        
        fireEvent(wordsInput, 'change', { target: { value: 'one hundred apples' } });
        const error = getByText(/Invalid word/);
        expect(error?.textContent).toContain('Invalid word: "apples"');
    });

    it('clears both fields on reset', async () => {
        await render(<NumberWordConverter />);
        const numberInput = getByLabelText('Number input') as HTMLInputElement;
        const wordsInput = getByLabelText('Words input') as HTMLTextAreaElement;
        const resetButton = getByText('Reset');
        
        fireEvent(numberInput, 'change', { target: { value: '500' } });
        expect(wordsInput.value).toBe('five hundred');

        fireEvent(resetButton!.parentElement!, 'click');

        expect(numberInput.value).toBe('');
        expect(wordsInput.value).toBe('');
    });
});
