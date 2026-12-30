# Store Management System

A web-based Store Management System built with **React**, **Vite**, **Tailwind CSS**, **PHP**, and **MySQL/MariaDB**. The React frontend communicates with a small PHP JSON API running locally through XAMPP.

The application manages products, customers, sales, and inventory, and displays store statistics on the dashboard.

## Features

- Dashboard with store statistics and monthly sales data
- Product management: add, view, edit, and delete products
- Customer management: add, view, edit, and delete customers
- Sales listing and sale creation
- Sale status management: `Completed`, `Pending`, and `Cancelled`
- Inventory and low-stock information
- MySQL/MariaDB database integration through a PHP API

## Technologies

| Part | Technology |
|---|---|
| Frontend | React 19 |
| Development server and build tool | Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Routing | React Router |
| Backend API | PHP with PDO |
| Database | MySQL / MariaDB |
| Local server | XAMPP (Apache and MySQL) |

## Project structure

```text
SMS/
├── api/
│   └── index.php          # PHP JSON API (copy this into XAMPP)
├── database.sql           # Database and sample-data setup script
├── public/
├── screenshots/
├── src/
│   ├── components/        # Reusable UI components
│   ├── context/           # Shared store data and API requests
│   ├── data/              # Frontend data
│   ├── pages/             # Dashboard, products, customers, sales, etc.
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Requirements

Install or have the following available:

- [Node.js](https://nodejs.org/) and npm
- [XAMPP](https://www.apachefriends.org/) with Apache and MySQL
- A modern web browser

## Installation and setup

Complete the following steps in order.

### 1. Set up the database in XAMPP

1. Open the **XAMPP Control Panel**.
2. Start **Apache** and **MySQL**.
3. Open [http://localhost/phpmyadmin](http://localhost/phpmyadmin).
4. Select the **Import** tab.
5. Choose the `database.sql` file located in this project's root folder.
6. Click **Import** or **Go**.

The SQL script creates a database named:

```sql
store_management
```

It also creates the required tables and inserts sample records.

### 2. Database tables

The application requires these four tables in the `store_management` database:

| Table | Purpose | Important columns |
|---|---|---|
| `customers` | Stores customer contact details | `id`, `name`, `email`, `phone`, `created_at` |
| `products` | Stores products, prices, categories, and stock | `id`, `name`, `category`, `price`, `stock`, `created_at` |
| `sales` | Stores each sale and its customer, date, and status | `id`, `customer_id`, `sale_date`, `status`, `created_at` |
| `sale_items` | Stores the products and quantities included in each sale | `id`, `sale_id`, `product_id`, `quantity`, `unit_price` |

**Relationships:**

- One customer can have many sales. `sales.customer_id` references `customers.id`.
- One sale can contain multiple sale items. `sale_items.sale_id` references `sales.id`.
- Each sale item refers to a product. `sale_items.product_id` references `products.id`.

You do not need to create these tables manually if you import the supplied `database.sql` file successfully.

> **Important:** Import the SQL file once when setting up a fresh database. It inserts demonstration records; importing it repeatedly can add duplicate sample records. If you already have the four tables and data, do not import it again unless you intend to reset or supplement your data.

### 3. Install the PHP API in XAMPP

The frontend does not connect directly to MySQL. It sends HTTP requests to the PHP API.

1. Open your XAMPP installation directory.
2. Go to the `htdocs` folder. The default location is:

   ```text
   C:\xampp\htdocs
   ```

3. Create a new folder named:

   ```text
   store-api
   ```

4. Open this project's `api` folder.
5. Copy `index.php` into the new `store-api` folder.

The final location must be:

```text
C:\xampp\htdocs\store-api\index.php
```

**If your PHP file is named `api.php`:** place it in the `store-api` folder and rename it to `index.php`. The frontend is configured to request `http://localhost/store-api/index.php`.

Your XAMPP folder should look like this:

```text
C:\xampp\htdocs\
└── store-api\
    └── index.php
```

#### Check the database connection settings

Open:

```text
C:\xampp\htdocs\store-api\index.php
```

Find the database connection settings and make sure they match your local MySQL configuration:

```php
$host = "localhost";
$db = "store_management";
$user = "root";
$password = "";
```

These are the usual default XAMPP settings. If you assigned a password to the MySQL `root` account, replace the empty password with your actual local password.

### 4. Test the PHP API

Make sure Apache and MySQL are running in XAMPP.

Open this URL in your browser:

[http://localhost/store-api/index.php?resource=dashboard](http://localhost/store-api/index.php?resource=dashboard)

A successful response should be JSON containing data such as:

- `products`
- `customers`
- `sales`
- `stats`
- `monthlySales`

If you receive a database connection error, check that MySQL is running, the database exists, and the credentials in `index.php` are correct.

### 5. Install and run the React frontend

Open a terminal in the root folder of this project (the folder containing `package.json`).

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Vite will display a local address, normally:

```text
http://localhost:5173
```

Open that address in your browser.

Keep XAMPP's Apache and MySQL services running while using the application.

## API configuration

The frontend API URL is configured in:

```text
src/context/StoreContext.jsx
```

The current URL is:

```js
const API = "http://localhost/store-api/index.php";
```

If you change the XAMPP folder name or API location, update this URL to match.

The PHP API uses PDO to connect to MySQL/MariaDB and returns JSON responses. It supports the following resources:

| Resource | Supported operations |
|---|---|
| `dashboard` | GET |
| `products` | GET, POST, PUT, DELETE |
| `customers` | GET, POST, PUT, DELETE |
| `sales` | GET, POST, PUT, DELETE (sale deletion is intentionally rejected) |

Examples:

```text
http://localhost/store-api/index.php?resource=dashboard
http://localhost/store-api/index.php?resource=products
http://localhost/store-api/index.php?resource=customers
http://localhost/store-api/index.php?resource=sales
```

For update and delete requests, the API also accepts an `id` query parameter. POST and PUT request data is sent as JSON.

## Important application behaviour

- Creating a **Completed** sale reduces the stock of the sold products.
- Creating a **Pending** or **Cancelled** sale does not reduce stock.
- Changing a sale's status later does **not** automatically adjust stock.
- Sale deletion is blocked by the API to avoid changing transaction history without restoring stock correctly.
- Customer deletion is blocked if that customer has sales, preserving transaction history.
- The API uses the product's current database price when a sale is created and stores it as the sale item's `unit_price`.

## Troubleshooting

### The frontend cannot load data

- Confirm Apache and MySQL are running in XAMPP.
- Open the dashboard API URL directly in your browser.
- Confirm the API file is at `C:\xampp\htdocs\store-api\index.php`.
- Confirm the database is named `store_management`.
- Check the username and password in the PHP file.

### The API returns a database connection error

- Make sure the `store_management` database exists in phpMyAdmin.
- Make sure all four required tables exist.
- Check the MySQL credentials in `index.php`.
- Check that PHP's PDO MySQL extension is enabled in your XAMPP PHP installation.

### Products or customers are missing

- Check that the SQL import completed successfully.
- Select the `store_management` database in phpMyAdmin and inspect its tables.
- Check the API endpoint for a JSON response or error.

### The API URL does not work

- Make sure the folder is named `store-api` under `htdocs`.
- Make sure the PHP entry file is named `index.php`.
- If you changed the folder name, update the URL in `src/context/StoreContext.jsx`.

## Available npm scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Build the frontend for production
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Security note

This project is intended for local development and educational use. The API currently allows cross-origin requests and uses the default XAMPP root-account configuration. Before deploying it publicly, configure proper authentication and authorization, restrict CORS to trusted origins, use secure database credentials, validate all input on the server, and apply appropriate production security protections.

## License

See the `LICENSE` file in the project root.
