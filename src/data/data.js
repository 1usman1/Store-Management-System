// Central sample data for the whole application.
// Replace these objects with API/database data when your backend is ready.

export const storeData = {
  storeName: "Northstar Store",
  currency: "AFN",

  stats: {
    totalRevenue: 248500,
    totalOrders: 384,
    totalProducts: 126,
    lowStockItems: 8,
    revenueChange: 12.8,
    ordersChange: 8.2,
  },

  monthlySales: [
    { month: "Jan", amount: 18000 },
    { month: "Feb", amount: 22000 },
    { month: "Mar", amount: 19500 },
    { month: "Apr", amount: 28000 },
    { month: "May", amount: 25500 },
    { month: "Jun", amount: 32000 },
    { month: "Jul", amount: 29500 },
    { month: "Aug", amount: 38000 },
    { month: "Sep", amount: 34500 },
    { month: "Oct", amount: 42000 },
    { month: "Nov", amount: 39000 },
    { month: "Dec", amount: 48000 },
  ],

  products: [
    { id: "P-1001", name: "Wireless Mouse", category: "Electronics", price: 850, stock: 42, status: "In stock" },
    { id: "P-1002", name: "Mechanical Keyboard", category: "Electronics", price: 3200, stock: 18, status: "In stock" },
    { id: "P-1003", name: "USB-C Cable", category: "Accessories", price: 250, stock: 6, status: "Low stock" },
    { id: "P-1004", name: "Notebook A5", category: "Stationery", price: 90, stock: 120, status: "In stock" },
    { id: "P-1005", name: "Desk Lamp", category: "Home", price: 1450, stock: 4, status: "Low stock" },
    { id: "P-1006", name: "Laptop Stand", category: "Accessories", price: 1100, stock: 23, status: "In stock" },
    { id: "P-1007", name: "Ballpoint Pens (Pack)", category: "Stationery", price: 180, stock: 9, status: "Low stock" },
  ],

  sales: [
    { id: "S-2048", customer: "Ahmad Rahimi", date: "2026-12-25", items: 3, total: 4100, status: "Completed" },
    { id: "S-2047", customer: "Sara Noori", date: "2026-12-24", items: 2, total: 1750, status: "Completed" },
    { id: "S-2046", customer: "Omid Azizi", date: "2026-12-24", items: 1, total: 3200, status: "Pending" },
    { id: "S-2045", customer: "Maryam Ahmadi", date: "2026-12-23", items: 4, total: 2680, status: "Completed" },
    { id: "S-2044", customer: "Farid Wafa", date: "2026-12-22", items: 2, total: 1950, status: "Cancelled" },
  ],

  customers: [
    { id: "C-001", name: "Ahmad Rahimi", email: "ahmad@example.com", phone: "+93 700 000 001", orders: 12, spent: 18400 },
    { id: "C-002", name: "Sara Noori", email: "sara@example.com", phone: "+93 700 000 002", orders: 8, spent: 12300 },
    { id: "C-003", name: "Omid Azizi", email: "omid@example.com", phone: "+93 700 000 003", orders: 5, spent: 8900 },
    { id: "C-004", name: "Maryam Ahmadi", email: "maryam@example.com", phone: "+93 700 000 004", orders: 15, spent: 22600 },
    { id: "C-005", name: "Farid Wafa", email: "farid@example.com", phone: "+93 700 000 005", orders: 3, spent: 4200 },
  ],
};
