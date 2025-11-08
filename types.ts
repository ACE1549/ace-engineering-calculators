import React from 'react';

export interface Calculator {
  id: string;
  name: string;
  description: string;
  component: React.FC;
  formula?: string;
  formulaUnits?: { [key: string]: string };
  keywords?: string[];
}

export interface Converter {
  id: string;
  name: string;
  description: string;
  component: React.FC;
  keywords?: string[];
}

export interface Category {
  id:string;
  name: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
  calculators: Calculator[];
  converters?: Converter[];
}