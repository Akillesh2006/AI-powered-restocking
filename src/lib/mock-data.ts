import type { Product, OverviewCard } from '@/lib/types';
import { Package, Warehouse, AlertTriangle, BarChart, Truck, ShoppingCart } from 'lucide-react';

const generateSalesData = (baseSales: number, baseStock: number) => {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
    return months.map(month => ({
        month,
        sales: Math.floor(baseSales + (Math.random() - 0.5) * baseSales * 0.5),
        stock: Math.floor(baseStock + (Math.random() - 0.5) * baseStock * 0.3)
    }));
};

export const products: Product[] = [
  {
    id: 'prod_001',
    name: 'Amul Butter',
    sku: 'SKU-94384',
    stock: 48,
    threshold: 20,
    expiryDate: '2024-10-15',
    category: 'Dairy & Staples',
    supplier: 'Amul India',
    unitPrice: 52.00,
    salesData: generateSalesData(150, 50),
  },
  {
    id: 'prod_002',
    name: 'Parle-G Biscuits',
    sku: 'SKU-19283',
    stock: 15,
    threshold: 10,
    expiryDate: '2024-08-25',
    category: 'Snacks & Biscuits',
    supplier: 'Parle Products',
    unitPrice: 10.00,
    salesData: generateSalesData(500, 100),
  },
  {
    id: 'prod_003',
    name: 'Tata Tea Gold',
    sku: 'SKU-54321',
    stock: 75,
    threshold: 30,
    expiryDate: '2025-01-20',
    category: 'Beverages',
    supplier: 'Tata Consumer Products',
    unitPrice: 150.00,
    salesData: generateSalesData(120, 80),
  },
  {
    id: 'prod_004',
    name: 'Maggi 2-Minute Noodles',
    sku: 'SKU-87654',
    stock: 8,
    threshold: 10,
    expiryDate: '2024-08-18',
    category: 'Snacks & Biscuits',
    supplier: 'Nestle India',
    unitPrice: 14.00,
    salesData: generateSalesData(400, 50),
  },
  {
    id: 'prod_005',
    name: 'Britannia Good Day Cookies',
    sku: 'SKU-23456',
    stock: 25,
    threshold: 15,
    expiryDate: '2024-09-30',
    category: 'Snacks & Biscuits',
    supplier: 'Britannia Industries',
    unitPrice: 35.00,
    salesData: generateSalesData(300, 60),
  },
  {
    id: 'prod_006',
    name: 'Dabur Red Toothpaste',
    sku: 'SKU-78901',
    stock: 32,
    threshold: 20,
    expiryDate: '2025-03-10',
    category: 'Personal Care',
    supplier: 'Dabur India',
    unitPrice: 99.00,
    salesData: generateSalesData(80, 40),
  },
  {
    id: 'prod_007',
    name: 'Aashirvaad Atta',
    sku: 'SKU-11223',
    stock: 9,
    threshold: 15,
    expiryDate: '2025-06-01',
    category: 'Dairy & Staples',
    supplier: 'ITC Limited',
    unitPrice: 450.00,
    salesData: generateSalesData(50, 20),
  },
  {
    id: 'prod_008',
    name: 'Saffola Gold Oil',
    sku: 'SKU-48291',
    stock: 40,
    threshold: 20,
    expiryDate: '2025-11-01',
    category: 'Dairy & Staples',
    supplier: 'Marico',
    unitPrice: 210.00,
    salesData: generateSalesData(70, 30),
  },
  {
    id: 'prod_009',
    name: 'Cadbury Dairy Milk',
    sku: 'SKU-31415',
    stock: 120,
    threshold: 50,
    expiryDate: '2024-12-31',
    category: 'Snacks & Biscuits',
    supplier: 'Mondelez India',
    unitPrice: 45.00,
    salesData: generateSalesData(600, 150),
  },
  {
    id: 'prod_010',
    name: 'Colgate MaxFresh Toothpaste',
    sku: 'SKU-27182',
    stock: 55,
    threshold: 25,
    expiryDate: '2025-08-15',
    category: 'Personal Care',
    supplier: 'Colgate-Palmolive',
    unitPrice: 110.00,
    salesData: generateSalesData(90, 60),
  },
  {
    id: 'prod_011',
    name: 'Lays Classic Salted Chips',
    sku: 'SKU-16180',
    stock: 75,
    threshold: 30,
    expiryDate: '2024-10-10',
    category: 'Snacks & Biscuits',
    supplier: 'PepsiCo',
    unitPrice: 20.00,
    salesData: generateSalesData(700, 100),
  },
  {
    id: 'prod_012',
    name: 'Fortune Besan',
    sku: 'SKU-66264',
    stock: 22,
    threshold: 10,
    expiryDate: '2025-02-28',
    category: 'Dairy & Staples',
    supplier: 'Adani Wilmar',
    unitPrice: 78.00,
    salesData: generateSalesData(60, 25),
  }
];

export const overviewCards: OverviewCard[] = [
  {
    title: 'Total Products',
    value: '2,350',
    icon: Warehouse,
    change: '+12 last month',
  },
  {
    title: 'Low Stock Items',
    value: '12',
    icon: AlertTriangle,
    change: '+3 from yesterday',
    changeType: 'increase'
  },
  {
    title: 'Predicted Demand',
    value: '1,200 units',
    icon: BarChart,
    change: 'Next 7 days',
  },
  {
    title: 'Restocks Needed',
    value: '8',
    icon: Truck,
    change: 'Based on forecast',
  },
];

const generateRecentDates = (days: number) => {
    const dates = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
};

const stockDates = generateRecentDates(14);
export const stockLevelData = [
  { date: stockDates[0], stock: 2200 },
  { date: stockDates[1], stock: 2150 },
  { date: stockDates[2], stock: 2250 },
  { date: stockDates[3], stock: 2180 },
  { date: stockDates[4], stock: 2100 },
  { date: stockDates[5], stock: 2000 },
  { date: stockDates[6], stock: 1950 },
  { date: stockDates[7], stock: 2050 },
  { date: stockDates[8], stock: 2100 },
  { date: stockDates[9], stock: 2120 },
  { date: stockDates[10], stock: 2080 },
  { date: stockDates[11], stock: 2130 },
  { date: stockDates[12], stock: 2200 },
  { date: stockDates[13], stock: 2250 },
];

const forecastDates = generateRecentDates(7);
const futureDates = [];
const today = new Date();
for (let i = 1; i <= 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    futureDates.push(date.toISOString().split('T')[0]);
}

export const demandForecastData = [
  ...stockLevelData.slice(-7).map(d => ({...d, type: 'Historical'})),
  { date: futureDates[0], stock: 2280, type: 'Forecast' },
  { date: futureDates[1], stock: 2300, type: 'Forecast' },
  { date: futureDates[2], stock: 2290, type: 'Forecast' },
  { date: futureDates[3], stock: 2350, type: 'Forecast' },
  { date: futureDates[4], stock: 2400, type: 'Forecast' },
  { date: futureDates[5], stock: 2380, type: 'Forecast' },
  { date: futureDates[6], stock: 2420, type: 'Forecast' },
];


export const auditLogs = [
    { id: 'log_001', user: 'admin@example.com', action: 'Added new product: Organic Almond Milk', timestamp: '2024-07-20T10:00:00Z' },
    { id: 'log_002', user: 'manager@example.com', action: 'Updated stock for Gluten-Free Bread, new stock: 15', timestamp: '2024-07-20T09:30:00Z' },
    { id: 'log_003', user: 'admin@example.com', action: 'Generated restock suggestion for Grass-Fed Beef Steaks', timestamp: '2024-07-20T09:00:00Z' },
    { id: 'log_004', user: 'system', action: 'Ran weekly demand forecast', timestamp: '2024-07-19T18:00:00Z' },
    { id: 'log_005', user: 'manager@example.com', action: 'Deleted product: Old Stock Item (SKU-00000)', timestamp: '2024-07-19T15:45:00Z' },
];
