CREATE DATABASE IF NOT EXISTS store_management
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE store_management;

CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) DEFAULT NULL,
  phone VARCHAR(40) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(12,2) NOT NULL DEFAULT 0,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  sale_date DATE NOT NULL,
  status ENUM('Completed','Pending','Cancelled') NOT NULL DEFAULT 'Completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

CREATE TABLE IF NOT EXISTS sale_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sale_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  unit_price DECIMAL(12,2) NOT NULL,
  FOREIGN KEY (sale_id) REFERENCES sales(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO customers (name,email,phone) VALUES
('Ahmad Rahimi','ahmad@example.com','+93 700 000 001'),
('Sara Noori','sara@example.com','+93 700 000 002'),
('Omid Azizi','omid@example.com','+93 700 000 003'),
('Maryam Ahmadi','maryam@example.com','+93 700 000 004'),
('Farid Wafa','farid@example.com','+93 700 000 005');

INSERT INTO products (name,category,price,stock) VALUES
('Wireless Mouse','Electronics',850,42),
('Mechanical Keyboard','Electronics',3200,18),
('USB-C Cable','Accessories',250,6),
('Notebook A5','Stationery',90,120),
('Desk Lamp','Home',1450,4),
('Laptop Stand','Accessories',1100,23),
('Ballpoint Pens (Pack)','Stationery',180,9);

INSERT INTO sales (customer_id,sale_date,status) VALUES
(1,'2026-01-12','Completed'),
(2,'2026-02-18','Completed'),
(3,'2026-03-07','Completed'),
(4,'2026-04-11','Completed'),
(5,'2026-05-19','Completed'),
(1,'2026-06-21','Completed'),
(2,'2026-07-09','Completed'),
(3,'2026-08-14','Completed'),
(4,'2026-09-03','Completed'),
(5,'2026-10-16','Completed'),
(1,'2026-11-22','Completed'),
(1,'2026-12-25','Completed'),
(2,'2026-12-24','Completed'),
(3,'2026-12-24','Pending'),
(4,'2026-12-23','Completed'),
(5,'2026-12-22','Cancelled');

INSERT INTO sale_items (sale_id,product_id,quantity,unit_price) VALUES
(1,1,2,850),(1,3,1,250),
(2,2,1,3200),(2,4,2,90),
(3,6,1,1100),(3,3,2,250),
(4,5,1,1450),(4,7,2,180),
(5,1,1,850),(5,4,3,90),
(6,2,1,3200),(6,3,1,250),
(7,6,2,1100),(7,7,1,180),
(8,1,2,850),(8,5,1,1450),
(9,2,1,3200),(9,4,2,90),
(10,6,1,1100),(10,3,2,250),
(11,5,1,1450),(11,7,2,180),
(12,1,2,850),(12,2,1,2400),
(13,3,3,250),(13,4,2,500),
(14,2,1,3200),
(15,5,1,1450),(15,7,2,180),
(16,6,1,1100),(16,3,2,425);
