
import React from 'react';
import { Category } from '../types';
import { triggerHapticFeedback } from '../utils/haptics';

interface SidebarProps {
  categories: Category[];
  selectedCategory: Category | null;
  onSelectCategory: (category: Category) => void;
  onHome: () => void;
}

const SidebarButton: React.FC<{
    label: string;
    isSelected: boolean;
    onClick: () => void;
    icon?: React.FC<React.SVGProps<SVGSVGElement>>;
}> = ({ label, isSelected, onClick, icon: Icon }) => {
    return (
        <a
            href="#"
            onClick={(e) => {
                e.preventDefault();
                onClick();
            }}
            className={`flex items-center w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isSelected 
                ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300' 
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
        >
            {Icon && <Icon className={`h-5 w-5 mr-3 flex-shrink-0 ${isSelected ? 'text-sky-600 dark:text-sky-400' : 'text-gray-400 dark:text-gray-500'}`} />}
            <span>{label}</span>
        </a>
    );
};

export const Sidebar: React.FC<SidebarProps> = ({ categories, selectedCategory, onSelectCategory, onHome }) => {
  const allCategory = categories.find(c => c.id === 'all');
  const otherCategories = categories.filter(c => c.id !== 'all');

  const handleSelect = (category: Category | null) => {
      triggerHapticFeedback(30);
      if (category) {
          onSelectCategory(category);
      } else {
          onHome();
      }
  }

  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
        <nav className="sticky top-28 space-y-1 pr-4">
            {allCategory && <SidebarButton 
                label={allCategory.name} 
                isSelected={selectedCategory?.id === 'all'} 
                onClick={() => handleSelect(allCategory)}
                icon={allCategory.icon}
            />}
            <div className="!mt-6 space-y-1">
                {otherCategories.map(cat => (
                    <SidebarButton 
                        key={cat.id}
                        label={cat.name}
                        isSelected={selectedCategory?.id === cat.id}
                        onClick={() => handleSelect(cat)}
                        icon={cat.icon}
                    />
                ))}
            </div>
        </nav>
    </aside>
  );
};
