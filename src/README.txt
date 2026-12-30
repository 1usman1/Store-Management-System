STORE MANAGEMENT SYSTEM - SRC FOLDER

Copy the contents of this folder into your Vite project's src/ directory.

Install:
  npm install react-router-dom lucide-react
  npm install tailwindcss @tailwindcss/vite

For Tailwind CSS v4, add tailwindcss() to vite.config.js alongside react():

  import { defineConfig } from "vite";
  import react from "@vitejs/plugin-react";
  import tailwindcss from "@tailwindcss/vite";

  export default defineConfig({
    plugins: [react(), tailwindcss()],
  });

Run:
  npm run dev

PERFORMANCE FEATURES
- All five pages use React.lazy() for route-based code splitting.
- Suspense displays a loading indicator while a page chunk is loading.
- All five page components use React.memo().
- The sidebar/header Layout stays mounted while route content changes.

React.memo can skip parent-driven renders when props are unchanged. It does not
prevent renders caused by a component's own state or context updates.

DATA
Pages import storeData from data/data.js. It is local sample data, not a live
database or API connection.

ADDITIONAL FEATURES
- ErrorBoundary.jsx catches render errors in its child tree and displays a retry UI.
- useCallback stabilizes the mobile menu and product search event handlers.
- useMemo caches the filtered product list until the search term changes.
Note: Error boundaries do not catch event-handler errors or asynchronous errors.
