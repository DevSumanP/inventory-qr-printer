'use client';

import React, { createContext, useContext, useState, useMemo } from 'react';
import { LABEL_SHEETS, THERMAL_LABELS, DESIGNS, MOCK_DATA, PaperTemplate, DesignTemplate } from '@/lib/constants';

export type TextElementSettings = {
  fontSize: number;
  maxLines: number;
  bold: boolean;
  italic: boolean;
  align: 'left' | 'center' | 'right';
};

type AppState = {
  paperType: 'sheet' | 'thermal' | 'custom';
  selectedPaper: PaperTemplate;
  selectedDesign: DesignTemplate;
  currentDesign: DesignTemplate;
  data: any[];
  page: number;
  totalPages: number;
  barcodeFormat: string;
  cutlines: boolean;
  bcWidthPct: number;
  bcHeightPct: number;
  titleSettings: TextElementSettings;
  subtitleSettings: TextElementSettings;
  barcodeTextSettings: TextElementSettings;
};

type PrintContextType = {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  updateState: (updates: Partial<AppState>) => void;
};

const initialState: AppState = {
  paperType: 'sheet',
  selectedPaper: LABEL_SHEETS[3], // Formtec 3105 (2x7)
  selectedDesign: DESIGNS[0],
  currentDesign: { ...DESIGNS[0] },
  data: MOCK_DATA,
  page: 0,
  totalPages: 1,
  barcodeFormat: 'code128',
  cutlines: false,
  bcWidthPct: 100,
  bcHeightPct: 100,
  titleSettings: {
    fontSize: 10,
    maxLines: 1,
    bold: true,
    italic: false,
    align: 'center',
  },
  subtitleSettings: {
    fontSize: 9,
    maxLines: 1,
    bold: false,
    italic: false,
    align: 'center',
  },
  barcodeTextSettings: {
    fontSize: 8,
    maxLines: 1,
    bold: false,
    italic: false,
    align: 'center',
  },
};

const PrintContext = createContext<PrintContextType | undefined>(undefined);

export function PrintProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  // Derive totalPages and clamp page index
  const derivedState = useMemo(() => {
    const labelsPerPage = state.selectedPaper.cols * state.selectedPaper.rows;
    
    // Flatten data by quantity
    let totalItems = 0;
    state.data.forEach(item => {
      totalItems += (item.qty || 1);
    });
    if (totalItems === 0 && state.data.length === 0) totalItems = 1; // Fallback for sample item

    const totalPages = Math.max(1, Math.ceil(totalItems / labelsPerPage));
    const page = Math.min(state.page, totalPages - 1);

    return { ...state, totalPages, page };
  }, [state]);

  const updateState = (updates: Partial<AppState>) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const value = useMemo(() => ({ state: derivedState, setState, updateState }), [derivedState]);

  return <PrintContext.Provider value={value}>{children}</PrintContext.Provider>;
}

export function usePrintContext() {
  const context = useContext(PrintContext);
  if (context === undefined) {
    throw new Error('usePrintContext must be used within a PrintProvider');
  }
  return context;
}
