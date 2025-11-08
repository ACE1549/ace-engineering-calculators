import React from 'react';
import ReactDOM from 'react-dom/client';
// @ts-ignore
import { act } from 'react-dom/test-utils';

let container: HTMLDivElement | null = null;
let root: ReactDOM.Root | null = null;

// FIX: Export 'act' so it can be used in test files for async operations.
export { act };

export function setup() {
  container = document.createElement('div');
  document.body.appendChild(container);
  // @ts-ignore
  root = ReactDOM.createRoot(container);
}

export function teardown() {
    if (root && container) {
        act(() => {
            root!.unmount();
        });
        container!.remove();
        container = null;
        root = null;
    }
}

export async function render(element: React.ReactElement) {
    await act(async () => {
        root!.render(element);
    });
}

export function fireEvent(element: Element, eventType: string, options: any = {}) {
    const event = new Event(eventType, { bubbles: true });
    Object.assign(event, options.target);
    if ('value' in (options.target || {})) {
        (element as any).value = options.target.value;
    }
    act(() => {
        element.dispatchEvent(event);
    });
}

export function getByLabelText(text: string | RegExp): HTMLElement {
    const label = Array.from(document.querySelectorAll('label')).find(l => {
        return typeof text === 'string' ? l.textContent?.includes(text) : text.test(l.textContent || '');
    });
    if (!label) throw new Error(`Label not found for text: ${text}`);
    const inputId = label.getAttribute('for');
    if (!inputId) throw new Error(`Label for "${text}" has no "for" attribute`);
    const input = document.getElementById(inputId);
    if (!input) throw new Error(`Input with id "${inputId}" not found`);
    return input;
}

export function getByText(text: string | RegExp): HTMLElement {
    const element = Array.from(document.querySelectorAll('*')).find(el => {
         const hasText = el.textContent && (typeof text === 'string' ? el.textContent.includes(text) : text.test(el.textContent));
         const childHasText = Array.from(el.children).some(child => child.textContent && (typeof text === 'string' ? child.textContent.includes(text) : text.test(child.textContent)));
         return hasText && !childHasText;
    });
    if (!element) throw new Error(`Element with text not found: ${text}`);
    return element as HTMLElement;
}

export function queryByText(text: string | RegExp): HTMLElement | null {
    try {
        return getByText(text);
    } catch (e) {
        return null;
    }
}

// Simple Test Suite
type TestResult = { name: string; success: boolean; error?: string };
let testResults: TestResult[] = [];

export function getResults() {
    return [...testResults];
}

export function clearResults() {
    testResults = [];
}

export async function describe(suiteName: string, tests: () => void | Promise<void>) {
    console.group(suiteName);
    try {
        await tests();
    } catch (error: any) {
        console.error(`Error in suite ${suiteName}:`, error);
    }
    console.groupEnd();
}

export async function it(testName: string, testFn: () => void | Promise<void>) {
    setup();
    try {
        await testFn();
        console.log(`%c✓ ${testName}`, 'color: green');
        testResults.push({ name: testName, success: true });
    } catch (error: any) {
        console.error(`%c✗ ${testName}`, 'color: red');
        console.error(error);
        testResults.push({ name: testName, success: false, error: error.message });
    } finally {
        teardown();
    }
}

export function expect(actual: any) {
    return {
        toBe(expected: any) {
            if (actual !== expected) {
                throw new Error(`Expected ${JSON.stringify(actual)} to be ${JSON.stringify(expected)}`);
            }
        },
        toContain(expectedSubstring: string) {
            if (typeof actual !== 'string' || !actual.includes(expectedSubstring)) {
                throw new Error(`Expected "${actual}" to contain "${expectedSubstring}"`);
            }
        },
        toBeNull() {
             if (actual !== null) {
                throw new Error(`Expected ${JSON.stringify(actual)} to be null`);
            }
        },
        not: {
            toBe(expected: any) {
                if (actual === expected) {
                    throw new Error(`Expected ${JSON.stringify(actual)} not to be ${JSON.stringify(expected)}`);
                }
            },
            toContain(expectedSubstring: string) {
                if (typeof actual === 'string' && actual.includes(expectedSubstring)) {
                    throw new Error(`Expected "${actual}" not to contain "${expectedSubstring}"`);
                }
            },
            toBeNull() {
                if (actual === null) {
                    throw new Error(`Expected value not to be null`);
                }
            },
        },
    };
}