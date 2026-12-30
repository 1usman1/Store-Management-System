# Store Management System — XAMPP CRUD version

## What is included
- React + Vite frontend
- PHP + PDO JSON API
- MySQL database `store_management`
- Product CRUD (create, read, update, delete)
- Customer CRUD (create, read, update, delete; customer deletion is blocked when sales exist)
- Sales creation (one product per sale), sales listing and status updates
- Completed sales reduce product stock automatically
- Inventory and dashboard read live database data

## 1. Start XAMPP
Start Apache and MySQL.

## 2. Install the PHP API
Copy this project's `api` folder into `C:\xampp\htdocs\store-api`.
The final file must be:
`C:\xampp\htdocs\store-api\index.php`

Open `api/index.php` if necessary and verify the database settings:
- database: `store_management`
- username: `root`
- password: empty by default in XAMPP

If your MySQL root account has a password, update `$password`.

## 3. Confirm the API
Open:
`http://localhost/store-api/index.php?resource=dashboard`
You should see JSON with products, customers, sales and stats.

## 4. Start React
Open this project folder in VS Code terminal:
```bash
npm install
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## Important notes
- This version uses your existing tables and does not require re-importing the SQL file.
- Sales creation currently supports one product per transaction to keep the project beginner-friendly.
- Changing a sale's status does not automatically change stock. A completed sale reduces stock at creation time.
- Sales deletion is intentionally blocked to protect transaction and stock history.
- Customer deletion is blocked if the customer has any sales.
- For a real deployment, restrict CORS, add authentication, CSRF protection, validation and role-based access.
