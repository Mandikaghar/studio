
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

// --- Types ---
export type InventoryItem = {
    id: string;
    name: string;
    quantity: number;
    unit: 'kg' | 'g' | 'pcs';
    price: number;
    supplierId?: string;
    purchaseDate: Date;
};

export type Expense = {
    id: string;
    description: string;
    amount: number;
    category: 'groceries' | 'vegetables' | 'meat' | 'repairs' | 'utilities' | 'miscellaneous';
    date: Date;
    invoiceImage?: string; // Data URI
};

export type Supplier = {
    id: string;
    name: string;
    contactPerson?: string;
    phone: string;
    email?: string;
    address?: string;
};

// --- Mock Data ---
const mockSuppliers: Supplier[] = [
    { id: 'SUP-001', name: 'Al-Rehman Meat Supply', phone: '9876543210', contactPerson: 'Karim Bhai' },
    { id: 'SUP-002', name: 'Fresh Veggies Co.', phone: '8765432109' },
    { id: 'SUP-003', name: 'Hyderabad Spice Mart', phone: '7654321098', email: 'sales@hsm.com' }
];

const mockInventory: InventoryItem[] = [
    { id: 'INV-001', name: 'Chicken', quantity: 50, unit: 'kg', price: 180, supplierId: 'SUP-001', purchaseDate: new Date() },
    { id: 'INV-002', name: 'Basmati Rice', quantity: 100, unit: 'kg', price: 90, supplierId: 'SUP-003', purchaseDate: new Date() },
    { id: 'INV-003', name: 'Tomatoes', quantity: 20, unit: 'kg', price: 40, supplierId: 'SUP-002', purchaseDate: new Date() },
];

const mockExpenses: Expense[] = [
    { id: 'EXP-001', description: 'Fridge compressor repair', amount: 4500, category: 'repairs', date: new Date() },
    { id: 'EXP-002', description: 'Monthly electricity bill', amount: 8200, category: 'utilities', date: new Date() },
];


// --- Storage Keys ---
const INVENTORY_STORAGE_KEY = 'inventory-items';
const EXPENSES_STORAGE_KEY = 'expenses';
const SUPPLIERS_STORAGE_KEY = 'suppliers';


type InventoryContextType = {
    inventoryItems: InventoryItem[];
    expenses: Expense[];
    suppliers: Supplier[];
    addInventoryItem: (item: Omit<InventoryItem, 'id' | 'purchaseDate'>) => void;
    addExpense: (expense: Omit<Expense, 'id' | 'date'>) => void;
    addSupplier: (supplier: Omit<Supplier, 'id'>) => void;
};


const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export function InventoryProvider({ children }: { children: React.ReactNode }) {
    const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>(mockInventory);
    const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
    const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);

    // In a real app, you would load from localStorage here.
    // For now, we start with mock data each time.

    const addInventoryItem = (item: Omit<InventoryItem, 'id' | 'purchaseDate'>) => {
        const newItem: InventoryItem = {
            ...item,
            id: `INV-${Date.now()}`,
            purchaseDate: new Date(),
        };
        setInventoryItems(prev => [newItem, ...prev]);
    };

    const addExpense = (expense: Omit<Expense, 'id' | 'date'>) => {
        const newExpense: Expense = {
            ...expense,
            id: `EXP-${Date.now()}`,
            date: new Date(),
        };
        setExpenses(prev => [newExpense, ...prev]);
    };

    const addSupplier = (supplier: Omit<Supplier, 'id'>) => {
        const newSupplier: Supplier = {
            ...supplier,
            id: `SUP-${Date.now()}`,
        };
        setSuppliers(prev => [newSupplier, ...prev]);
    };


    const value = {
        inventoryItems,
        expenses,
        suppliers,
        addInventoryItem,
        addExpense,
        addSupplier,
    };

    return <InventoryContext.Provider value={value}>{children}</InventoryContext.Provider>;
}

export function useInventory() {
    const context = useContext(InventoryContext);
    if (context === undefined) {
        throw new Error('useInventory must be used within an InventoryProvider');
    }
    return context;
}
