import { createContext, useContext, useEffect, useState } from "react";

const StoreDataContext = createContext(null);

// PHP API URL. If you change the folder name in htdocs, update this URL.
const API_URL = "http://localhost/store-api/index.php";

export function StoreDataProvider({ children }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error("Server returned an error.");
        return response.json();
      })
      .then((result) => {
        if (result.error) throw new Error(result.details || result.error);
        setData(result);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <StoreDataContext.Provider value={{ data, loading, error }}>
      {children}
    </StoreDataContext.Provider>
  );
}

export function useStoreData() {
  const context = useContext(StoreDataContext);
  if (!context) throw new Error("useStoreData must be used inside StoreDataProvider.");
  return context;
}
