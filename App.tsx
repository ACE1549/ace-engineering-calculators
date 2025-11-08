

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Category, Calculator, Converter } from './types';
import { categories } from './data/calculators';
import { AceLogo } from './components/icons/AceLogo';
import { TestRunner } from './components/TestRunner';
import { triggerHapticFeedback } from './utils/haptics';
import { Feedback } from './components/Feedback';
import { SuggestionBox } from './components/SuggestionBox';
import { DateDisplay } from './components/DateDisplay';
import { TimeDisplay } from './components/TimeDisplay';
import { ThemeToggle } from './components/ThemeToggle';
import { Sidebar } from './components/Sidebar';
// New Icons
import { ZoomInIcon } from './components/icons/ZoomInIcon';
import { ZoomOutIcon } from './components/icons/ZoomOutIcon';
import { BackIcon } from './components/icons/BackIcon';
import { aceLogoRedStarBase64 } from './assets/logo';

const allTools = categories.find(c => c.id === 'all')!;
const allCalculators = allTools?.calculators || [];
const allConverters = allTools?.converters || [];

const HeaderButton: React.FC<{ onClick: () => void, 'aria-label': string, children: React.ReactNode, className?: string }> = ({ onClick, 'aria-label': ariaLabel, children, className = '' }) => {
    const handleClick = () => {
        triggerHapticFeedback(30);
        onClick();
    };
    return (
        <button
            onClick={handleClick}
            aria-label={ariaLabel}
            className={`p-2 rounded-lg text-gray-500 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 ${className}`}
        >
            {children}
        </button>
    );
};

const Header: React.FC<{
    searchQuery: string,
    onSearchChange: (query: string) => void,
    onHome: () => void,
    onZoomIn: () => void,
    onZoomOut: () => void,
    zoomLevel: number,
    showBackButton: boolean,
    onBack: () => void,
    theme: 'light' | 'dark',
    toggleTheme: () => void,
}> = ({ searchQuery, onSearchChange, onHome, onZoomIn, onZoomOut, zoomLevel, showBackButton, onBack, theme, toggleTheme }) => (
    <header className="px-4 sm:px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg fixed w-full top-0 border-b border-gray-200 dark:border-sky-800/60 z-[1000] pt-[env(safe-area-inset-top)] h-36 sm:h-24">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 h-full">
            <div className="flex items-center space-x-2 sm:space-x-4">
                {showBackButton && (
                    <div className="sm:pr-2">
                        <HeaderButton onClick={onBack} aria-label="Go back">
                            <BackIcon className="h-6 w-6" />
                        </HeaderButton>
                    </div>
                )}
                <div onClick={onHome} className="flex items-center space-x-4 cursor-pointer">
                    <AceLogo className="h-10 w-10 flex-shrink-0" />
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                            ACE &amp; GRACE Calculators
                        </h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Master Your Calculations. Master Your Course.</p>
                    </div>
                </div>
            </div>
             <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-auto">
                    <input
                        type="search"
                        placeholder="Search for a tool..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-full bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg pl-3 pr-4 py-1.5 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none transition-all"
                        aria-label="Search tools"
                    />
                </div>
                
                 <div className="hidden sm:flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg">
                    <HeaderButton onClick={onZoomOut} aria-label="Zoom out">
                        <ZoomOutIcon className="h-5 w-5" />
                    </HeaderButton>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 px-1 w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
                    <HeaderButton onClick={onZoomIn} aria-label="Zoom in">
                        <ZoomInIcon className="h-5 w-5" />
                    </HeaderButton>
                </div>
                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
                 <TimeDisplay />
                 <DateDisplay />
            </div>
        </div>
    </header>
);

const Highlight: React.FC<{ text: string; highlight: string }> = ({ text, highlight }) => {
    if (!highlight.trim()) {
        return <>{text}</>;
    }
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
        <span>
            {parts.map((part, i) =>
                part.toLowerCase() === highlight.toLowerCase() ? (
                    <span key={i} className="bg-sky-500/30 text-sky-700 dark:text-sky-200 font-bold rounded-sm px-0.5">
                        {part}
                    </span>
                ) : (
                    part
                )
            )}
        </span>
    );
};

const CalculatorCard: React.FC<{ calculator: Calculator, highlight?: string }> = ({ calculator, highlight = '' }) => {
    return (
        <a 
            href={`?tool=${calculator.id}`} 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => triggerHapticFeedback(30)}
            className="block bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm p-6 rounded-lg cursor-pointer hover:bg-gray-50/80 dark:hover:bg-slate-700/80 hover:ring-2 hover:ring-emerald-500 transition-all transform hover:-translate-y-1 shadow-sm dark:shadow-none h-full"
        >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                 <Highlight text={calculator.name} highlight={highlight} />
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                <Highlight text={calculator.description} highlight={highlight} />
            </p>
        </a>
    );
};

const ConverterCard: React.FC<{ converter: Converter, highlight?: string }> = ({ converter, highlight = '' }) => {
    return (
        <a
            href={`?tool=${converter.id}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerHapticFeedback(30)}
            className="block bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm p-6 rounded-lg cursor-pointer hover:bg-gray-50/80 dark:hover:bg-slate-700/80 hover:ring-2 hover:ring-rose-500 transition-all transform hover:-translate-y-1 shadow-sm dark:shadow-none h-full"
        >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                <Highlight text={converter.name} highlight={highlight} />
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                <Highlight text={converter.description} highlight={highlight} />
            </p>
        </a>
    );
};

const App: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(allTools);
    const [selectedCalculator, setSelectedCalculator] = useState<Calculator | null>(null);
    const [selectedConverter, setSelectedConverter] = useState<Converter | null>(null);
    const [visitCount, setVisitCount] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [zoomLevel, setZoomLevel] = useState(1.0);
    const [theme, setTheme] = useState<'light' | 'dark'>(
        () => (localStorage.getItem('theme') as 'light' | 'dark') || 'dark'
    );

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    // Zoom effect
    useEffect(() => {
        const savedZoom = localStorage.getItem('appZoomLevel');
        if (savedZoom) {
            const parsedZoom = parseFloat(savedZoom);
            if (!isNaN(parsedZoom)) {
                setZoomLevel(parsedZoom);
            }
        }
    }, []);

    useEffect(() => {
        document.documentElement.style.fontSize = `${zoomLevel * 16}px`;
        localStorage.setItem('appZoomLevel', String(zoomLevel));
    }, [zoomLevel]);
    
    const zoomIn = () => setZoomLevel(level => Math.min(level + 0.1, 2.0));
    const zoomOut = () => setZoomLevel(level => Math.max(level - 0.1, 0.5));

    useEffect(() => {
        let count = parseInt(localStorage.getItem('visitCount') || '0', 10);
        count++;
        localStorage.setItem('visitCount', count.toString());
        setVisitCount(count);
    }, []);

    const findParentCategory = (toolId: string, type: 'calculator' | 'converter'): Category | undefined => {
        for (const category of categories) {
            const list = type === 'calculator' ? category.calculators : (category.converters || []);
            if (list.some(item => item.id === toolId)) {
                return category;
            }
        }
        return undefined;
    };
    
    // --- Routing Logic ---
    useEffect(() => {
        const syncStateFromUrl = () => {
            const params = new URLSearchParams(window.location.search);
            const toolId = params.get('tool');

            if (!toolId) {
                setSelectedCategory(allTools);
                setSelectedCalculator(null);
                setSelectedConverter(null);
                return;
            }

            const calculator = allCalculators.find(c => c.id === toolId);
            if (calculator) {
                const category = findParentCategory(calculator.id, 'calculator') || allTools;
                setSelectedCategory(category);
                setSelectedCalculator(calculator);
                setSelectedConverter(null);
                return;
            }

            const converter = allConverters.find(c => c.id === toolId);
            if (converter) {
                const category = findParentCategory(converter.id, 'converter') || allTools;
                setSelectedCategory(category);
                setSelectedConverter(converter);
                setSelectedCalculator(null);
                return;
            }
            
            // If tool ID from URL is invalid, reset to home
            history.replaceState(null, '', window.location.pathname);
            setSelectedCategory(allTools);
            setSelectedCalculator(null);
            setSelectedConverter(null);
        };

        syncStateFromUrl(); // Sync on initial load
        window.addEventListener('popstate', syncStateFromUrl); // Sync on back/forward
        
        return () => window.removeEventListener('popstate', syncStateFromUrl);
    }, []);

     // Scroll to top on navigation change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [selectedCategory, selectedCalculator, selectedConverter, searchQuery]);
    
    const searchResults = useMemo(() => {
        if (!searchQuery) return null;
        const lowerCaseQuery = searchQuery.toLowerCase();

        const calculateScore = (item: Calculator | Converter): number => {
            let score = 0;
            const name = item.name.toLowerCase();
            const description = item.description.toLowerCase();
            const keywords = (item.keywords || []).map(k => k.toLowerCase());

            if (name === lowerCaseQuery) {
                score += 100;
            } else if (name.startsWith(lowerCaseQuery)) {
                score += 50;
            } else if (name.includes(lowerCaseQuery)) {
                score += 20;
            }

            if (description.includes(lowerCaseQuery)) {
                score += 10;
            }
            
            for (const keyword of keywords) {
                if (keyword === lowerCaseQuery) {
                    score += 30;
                    break; 
                }
                if (keyword.includes(lowerCaseQuery)) {
                    score += 15;
                }
            }

            return score;
        };

        const scoredCalculators = allCalculators
            .map(calc => ({ ...calc, score: calculateScore(calc) }))
            .filter(calc => calc.score > 0)
            .sort((a, b) => b.score - a.score);

        const scoredConverters = allConverters
            .map(conv => ({ ...conv, score: calculateScore(conv) }))
            .filter(conv => conv.score > 0)
            .sort((a, b) => b.score - a.score);

        return { calculators: scoredCalculators, converters: scoredConverters };
    }, [searchQuery]);

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('run_tests')) {
        return <TestRunner />;
    }

    const handleSelectCategory = (category: Category) => {
        if (window.location.search !== '') {
            history.pushState(null, '', window.location.pathname);
        }
        setSelectedCategory(category);
        setSelectedCalculator(null);
        setSelectedConverter(null);
        setSearchQuery('');
    };

    const handleHome = () => {
        triggerHapticFeedback(30);
        
        history.pushState({ toolId: null }, '', window.location.pathname);
        
        setSelectedCategory(allTools);
        setSelectedCalculator(null);
        setSelectedConverter(null);
        setSearchQuery('');
    };

    const handleBack = () => {
        triggerHapticFeedback(30);
        // If there's a search query, clear it and stay on the page. Otherwise, go back in history.
        if (searchQuery) {
            setSearchQuery('');
        } else {
            window.history.back();
        }
    };
    
    const renderContent = () => {
        if (searchQuery && searchResults) {
            return (
                 <div>
                    <h2 className="text-3xl font-bold mb-6 text-sky-600 dark:text-sky-300">Search Results for "{searchQuery}"</h2>
                    {searchResults.calculators.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold mb-4 text-emerald-600 dark:text-emerald-300 border-l-4 border-emerald-500 dark:border-emerald-400 pl-3">Calculators</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {searchResults.calculators.map(calc => (
                                    <CalculatorCard key={calc.id} calculator={calc} highlight={searchQuery} />
                                ))}
                            </div>
                        </div>
                    )}
                     {searchResults.converters.length > 0 && (
                        <div className="mt-12">
                             <h3 className="text-2xl font-semibold mb-4 text-rose-600 dark:text-rose-300 border-l-4 border-rose-500 dark:border-rose-400 pl-3">Converters</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {searchResults.converters.map(conv => (
                                    <ConverterCard key={conv.id} converter={conv} highlight={searchQuery} />
                                ))}
                            </div>
                        </div>
                    )}
                    {searchResults.calculators.length === 0 && searchResults.converters.length === 0 && (
                        <p className="text-gray-500 dark:text-gray-400 text-center text-lg">No results found.</p>
                    )}
                </div>
            );
        }
        
        if (selectedCategory && selectedCalculator) {
            const CalculatorComponent = selectedCalculator.component;
            return (
                <div>
                    <div className="bg-white dark:bg-slate-800/60 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-gray-200 dark:border-emerald-500/30 shadow-lg">
                        <h2 className="text-2xl font-bold mb-2 text-emerald-600 dark:text-emerald-400">{selectedCalculator.name}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">{selectedCalculator.description}</p>
                        <CalculatorComponent />
                        {selectedCalculator.formula && (
                            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
                                <h3 className="text-lg font-semibold text-gray-600 dark:text-gray-400 mb-2">Formula</h3>
                                <div className="bg-gray-100 dark:bg-gray-900/50 p-4 rounded-md">
                                    <p className="text-center text-lg text-yellow-600 dark:text-yellow-300 font-mono tracking-wider">
                                        {selectedCalculator.formula}
                                    </p>
                                </div>
                                {selectedCalculator.formulaUnits && (
                                    <div className="mt-4">
                                        <h4 className="text-md font-semibold text-gray-600 dark:text-gray-400 mb-2">Where:</h4>
                                        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                                            {Object.entries(selectedCalculator.formulaUnits).map(([key, value]) => (
                                                <li key={key}>
                                                    <span className="font-semibold text-yellow-700 dark:text-yellow-400">{key}</span> = {value}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            );
        }

        if (selectedCategory && selectedConverter) {
            const ConverterComponent = selectedConverter.component;
            return (
                <div>
                    <div className="bg-white dark:bg-slate-800/60 backdrop-blur-sm p-6 sm:p-8 rounded-xl border border-gray-200 dark:border-rose-500/30 shadow-lg">
                        <h2 className="text-2xl font-bold mb-2 text-rose-600 dark:text-rose-400">{selectedConverter.name}</h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">{selectedConverter.description}</p>
                        <ConverterComponent />
                    </div>
                </div>
            );
        }

        if (selectedCategory) {
            return (
                <div>
                    <h2 className="text-3xl font-bold mb-6 text-sky-600 dark:text-sky-300">{selectedCategory.name}</h2>
                    
                    {selectedCategory.calculators.length > 0 && (
                        <div>
                            <h3 className="text-2xl font-semibold mb-4 text-emerald-600 dark:text-emerald-300 border-l-4 border-emerald-400 pl-3">Calculators</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {selectedCategory.calculators.map(calc => (
                                    <CalculatorCard key={calc.id} calculator={calc} />
                                ))}
                            </div>
                        </div>
                    )}

                    {selectedCategory.converters && selectedCategory.converters.length > 0 && (
                        <div className="mt-12">
                             <h3 className="text-2xl font-semibold mb-4 text-rose-600 dark:text-rose-300 border-l-4 border-rose-400 pl-3">Converters</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {selectedCategory.converters.map(conv => (
                                    <ConverterCard key={conv.id} converter={conv} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            );
        }
        
        // This part should not be reached anymore as we default to a category.
        return <p className="text-center text-gray-500">Please select a category.</p>;
    };

    const isDetailsPage = !!(selectedCalculator || selectedConverter);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gradient-to-br dark:from-gray-900 dark:to-slate-800 text-gray-900 dark:text-white font-sans transition-colors duration-300">
            <div
                className="fixed inset-0 bg-center bg-no-repeat opacity-5 dark:opacity-[0.03] pointer-events-none z-[-1]"
                style={{
                    backgroundImage: `url("${aceLogoRedStarBase64}")`,
                    backgroundSize: '800px',
                }}
            />
            <Header
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onHome={handleHome}
                onZoomIn={zoomIn}
                onZoomOut={zoomOut}
                zoomLevel={zoomLevel}
                showBackButton={isDetailsPage || !!searchQuery}
                onBack={handleBack}
                theme={theme}
                toggleTheme={toggleTheme}
            />
             <div className="max-w-7xl mx-auto flex pt-36 sm:pt-24">
                <Sidebar 
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onSelectCategory={handleSelectCategory}
                    onHome={handleHome}
                />
                <main className="flex-1 lg:pl-8 px-4 sm:px-0 min-w-0">
                    {renderContent()}
                </main>
            </div>
            <footer className="mt-12 px-8 pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))] bg-gray-100 dark:bg-gray-900/30 border-t border-gray-200 dark:border-sky-900/50">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-1">
                        <SuggestionBox />
                    </div>
                    <div className="md:col-span-1">
                        <Feedback />
                    </div>
                    <div className="text-center md:text-right">
                         <p className="text-gray-500 dark:text-gray-400 text-sm">
                            &copy; {new Date().getFullYear()} ACE & GRACE TRADERS.
                            <br/>All rights reserved.
                        </p>
                        <div className="mt-4">
                            <p className="text-gray-400 dark:text-gray-500 text-xs">VISIT COUNT</p>
                            <p className="text-2xl font-mono font-bold text-sky-600 dark:text-sky-400">{visitCount}</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;