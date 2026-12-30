import { createContext, useCallback, useContext, useEffect, useState } from "react";

const StoreContext = createContext(null);
const API = "http://localhost/store-api/index.php";

export function StoreProvider({ children }) {
  const [data, setData] = useState({ products: [], customers: [], sales: [], stats: { totalRevenue: 0, totalOrders: 0, totalProducts: 0, lowStockItems: 0 }, monthlySales: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setError("");
    try {
      const response = await fetch(`${API}?resource=dashboard`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not load store data.");
      setData(result);
    } catch (err) {
      setError(err.message || "API connection failed.");
    } finally {
      setLoading(false);
    }
  }, []);

  const request = useCallback(async (resource, method = "GET", payload = null, id = null) => {
    const url = `${API}?resource=${resource}${id ? `&id=${id}` : ""}`;
    const response = await fetch(url, {
      method,
      headers: payload ? { "Content-Type": "application/json" } : {},
      body: payload ? JSON.stringify(payload) : undefined,
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Request failed.");
    await refresh();
    return result;
  }, [refresh]);

  useEffect(() => { refresh(); }, [refresh]);

  return <StoreContext.Provider value={{ ...data, loading, error, refresh, request }}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
