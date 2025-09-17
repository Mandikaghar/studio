
'use client';

import type { MenuItem } from '@/lib/data';
import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';

export type OrderItem = {
  menuItem: MenuItem;
  quantity: number;
};

export type DuePayment = {
    id: string;
    customerName: string;
    customerPhone: string;
    amount: number;
    date: Date;
    status: 'paid' | 'unpaid';
    paidDate?: Date;
}

export type OrderStatus = 'New' | 'Confirmed' | 'Preparing' | 'Ready' | 'Delivered' | 'Cancelled';

export type KitchenOrder = {
    id: string;
    items: OrderItem[];
    total: number;
    orderType: 'dine-in' | 'takeaway';
    tableNumber: string;
    customerName: string;
    timestamp: Date;
    status: OrderStatus;
}


export type CompletedOrder = {
    id: string;
    items: OrderItem[];
    total: number;
    paymentMethod: 'cash' | 'bharatpe' | 'due';
    orderType: 'dine-in' | 'takeaway';
    date: Date;
}

const DUE_PAYMENTS_STORAGE_KEY = 'due-payments';
const COMPLETED_ORDERS_STORAGE_KEY = 'completed-orders';
const KITCHEN_ORDERS_STORAGE_KEY = 'kitchen-orders';


type OrderContextType = {
  items: OrderItem[];
  addItem: (menuItem: MenuItem, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearOrder: () => void;
  totalItems: number;
  subtotal: number;
  tax: number;
  total: number;
  orderType: 'dine-in' | 'takeaway';
  setOrderType: (type: 'dine-in' | 'takeaway') => void;
  tableNumber: string;
  setTableNumber: (table: string) => void;
  customerName: string;
  setCustomerName: (name: string) => void;
  customerPhone: string;
  setCustomerPhone: (phone: string) => void;
  paymentMethod: 'cash' | 'bharatpe' | 'due';
  setPaymentMethod: (method: 'cash' | 'bharatpe' | 'due') => void;
  duePayments: DuePayment[];
  addDuePayment: (payment: DuePayment) => void;
  updateDuePaymentStatus: (id: string, status: 'paid') => void;
  saveCompletedOrder: () => void;
  kitchenOrders: KitchenOrder[];
  sendOrderToKitchen: () => string;
  updateKitchenOrderStatus: (orderId: string, status: OrderStatus) => void;
  removeOrderFromKitchen: (orderId: string) => void;
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

const TAX_RATE = 0.05; // 5% tax

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<OrderItem[]>([]);
  const [orderType, setOrderType] = useState<'dine-in' | 'takeaway'>('dine-in');
  const [tableNumber, setTableNumber] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'bharatpe' | 'due'>('cash');
  const [duePayments, setDuePayments] = useState<DuePayment[]>([]);
  const [kitchenOrders, setKitchenOrders] = useState<KitchenOrder[]>([]);

  
  // Load data from localStorage on mount
  useEffect(() => {
    const savedDuePayments = localStorage.getItem(DUE_PAYMENTS_STORAGE_KEY);
    if (savedDuePayments) {
        try {
             const parsed: DuePayment[] = JSON.parse(savedDuePayments).map((p: any) => ({
                ...p,
                date: new Date(p.date),
                paidDate: p.paidDate ? new Date(p.paidDate) : undefined,
             }));
             setDuePayments(parsed);
        } catch (error) {
            console.error("Failed to parse due payments from localStorage", error);
        }
    }
    
    const savedKitchenOrders = localStorage.getItem(KITCHEN_ORDERS_STORAGE_KEY);
    if(savedKitchenOrders) {
        try {
            const parsed: KitchenOrder[] = JSON.parse(savedKitchenOrders).map((o: any) => ({
                ...o,
                timestamp: new Date(o.timestamp),
            }));
            setKitchenOrders(parsed);
        } catch(error) {
            console.error("Failed to parse kitchen orders from localStorage", error);
        }
    }
  }, []);

  const updateDuePaymentsInStorage = (updatedPayments: DuePayment[]) => {
    localStorage.setItem(DUE_PAYMENTS_STORAGE_KEY, JSON.stringify(updatedPayments));
  };
  
  const updateKitchenOrdersInStorage = (updatedOrders: KitchenOrder[]) => {
      localStorage.setItem(KITCHEN_ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));
  }


  const addItem = (menuItem: MenuItem, quantity = 1) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.menuItem.id === menuItem.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { menuItem, quantity }];
    });
  };

  const removeItem = (itemId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.menuItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
    } else {
      setItems((prevItems) =>
        prevItems.map((item) =>
          item.menuItem.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearOrder = () => {
    setItems([]);
    setTableNumber('');
    setCustomerName('');
    setCustomerPhone('');
    setPaymentMethod('cash');
  };
  
  const addDuePayment = (payment: DuePayment) => {
      const updatedPayments = [...duePayments, payment];
      setDuePayments(updatedPayments);
      updateDuePaymentsInStorage(updatedPayments);
  };
  
  const updateDuePaymentStatus = (id: string, status: 'paid') => {
      const updatedPayments = duePayments.map(p => p.id === id ? {...p, status, paidDate: new Date()} : p);
      setDuePayments(updatedPayments);
      updateDuePaymentsInStorage(updatedPayments);
  };

  const saveCompletedOrder = () => {
        const newOrder: CompletedOrder = {
            id: `ORD-${Date.now()}`,
            items,
            total,
            paymentMethod,
            orderType,
            date: new Date(),
        };

        const existingOrders = JSON.parse(localStorage.getItem(COMPLETED_ORDERS_STORAGE_KEY) || '[]') as CompletedOrder[];
        const updatedOrders = [...existingOrders, newOrder];
        localStorage.setItem(COMPLETED_ORDERS_STORAGE_KEY, JSON.stringify(updatedOrders));
    };

    const sendOrderToKitchen = (): string => {
        const orderId = `KIT-${Date.now()}`;
        const newKitchenOrder: KitchenOrder = {
            id: orderId,
            items,
            total,
            orderType,
            tableNumber,
            customerName,
            timestamp: new Date(),
            status: 'New'
        };
        const updatedOrders = [...kitchenOrders, newKitchenOrder];
        setKitchenOrders(updatedOrders);
        updateKitchenOrdersInStorage(updatedOrders);
        return orderId;
    }
    
    const updateKitchenOrderStatus = (orderId: string, status: OrderStatus) => {
        const updatedOrders = kitchenOrders.map(o => o.id === orderId ? {...o, status} : o);
        setKitchenOrders(updatedOrders);
        updateKitchenOrdersInStorage(updatedOrders);
    }

    const removeOrderFromKitchen = (orderId: string) => {
        const updatedOrders = kitchenOrders.filter(o => o.id !== orderId);
        setKitchenOrders(updatedOrders);
        updateKitchenOrdersInStorage(updatedOrders);
    }


  const { totalItems, subtotal, tax, total } = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    return { totalItems, subtotal, tax, total };
  }, [items]);

  const value = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearOrder,
    totalItems,
    subtotal,
    tax,
    total,
    orderType,
    setOrderType,
    tableNumber,
    setTableNumber,
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    paymentMethod,
    setPaymentMethod,
    duePayments,
    addDuePayment,
    updateDuePaymentStatus,
    saveCompletedOrder,
    kitchenOrders,
    sendOrderToKitchen,
    updateKitchenOrderStatus,
    removeOrderFromKitchen
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (context === undefined) {
    throw new Error('useOrder must be used within an OrderProvider');
  }
  return context;
}
