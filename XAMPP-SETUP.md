# Store Management System - XAMPP Database Setup

This project now reads its products, customers, sales, and dashboard figures from MariaDB/MySQL through a small PHP API.

## 1. Create the database

1. Open the XAMPP Control Panel.
2. Start **Apache** and **MySQL**.
3. Open `http://localhost/phpmyadmin`.
4. Select the **Import** tab.
5. Choose the `database.sql` file from this project.
6. Click **Import** / **Go**.

This creates the `store_management` database and inserts example records.

## 2. Put the PHP API in XAMPP

1. Open your XAMPP installation folder (usually `C:\xampp\htdocs`).
2. Create a folder named `store-api`.
3. Copy this project's `api/index.php` into that folder.

Your file should be here:

`C:\xampp\htdocs\store-api\index.php`

The API uses the normal XAMPP defaults: MySQL host `localhost`, username `root`, and an empty password.

If you have set a MySQL password, edit the PDO connection in `index.php`.

## 3. Start the React project

1. Keep the React project folder wherever you normally work.
2. Open a terminal in the project folder.
3. Run:

```bash
npm install
npm run dev
```

4. Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The frontend calls `http://localhost/store-api/index.php`.

## 4. Quick connection test

Open this address in your browser:

`http://localhost/store-api/index.php`

You should see JSON containing `products`, `customers`, `sales`, and `stats`.

## Database tables

- `customers` - customer contact information
- `products` - product names, categories, prices, and stock
- `sales` - each sale and its customer/date/status
- `sale_items` - products and quantities belonging to each sale

## Important

- This is a simple **read-only connection** for the current dashboard/pages. It displays database records but does not yet add, edit, or delete records.
- The sample data is inserted when you import `database.sql`. Import it into a fresh database; importing it repeatedly will add duplicate sample records.
- If your Vite port is not `5173`, update the allowed origin in `api/index.php`.
- If you rename `store-api`, update `API_URL` in `src/context/StoreDataContext.jsx`.
