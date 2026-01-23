'use client';

import { createContext, useContext, ReactNode, useState } from 'react';
import type { Sale, CashoutRecord, Product, Staff, PettyCashItem } from './types';
import useLocalStorage from '@/hooks/use-local-storage';
import { detailedMockProducts, mockStaff } from './mock-data';
import { generateFolio } from './utils';

interface DataContextType {
  sales: Sale[];
  addSale: (sale: Omit<Sale, 'id' | 'folio' | 'date'>) => Sale;
  cashouts: CashoutRecord[];
  addCashout: (cashout: Omit<CashoutRecord, 'id' | 'date'>) => CashoutRecord;
  products: Product[];
  setProducts: (products: Product[]) => void;
  staff: Staff[];
  setStaff: (staff: Staff[]) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [sales, setSales] = useLocalStorage<Sale[]>('flora-pos-sales', []);
  const [cashouts, setCashouts] = useLocalStorage<CashoutRecord[]>('flora-pos-cashouts', []);
  const [products, setProducts] = useState<Product[]>(detailedMockProducts);
  const [staff, setStaff] = useState<Staff[]>(mockStaff);

  const addSale = (saleData: Omit<Sale, 'id' | 'folio' | 'date'>): Sale => {
    const newSale: Sale = {
      ...saleData,
      id: `sale_${Date.now()}`,
      folio: generateFolio(),
      date: new Date().toISOString(),
    };
    setSales([...sales, newSale]);
    return newSale;
  };
  
  const addCashout = (cashoutData: Omit<CashoutRecord, 'id' | 'date'>): CashoutRecord => {
    const newCashout: CashoutRecord = {
      ...cashoutData,
      id: `co_${Date.now()}`,
      date: new Date().toISOString(),
    };
    setCashouts([...cashouts, newCashout]);
    return newCashout;
  };
  
  const value = {
    sales,
    addSale,
    cashouts,
    addCashout,
    products,
    setProducts,
    staff,
    setStaff
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
