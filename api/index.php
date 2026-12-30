<?php
// Simple JSON API for the Store Management System (XAMPP / MySQL).
header("Content-Type: application/json; charset=utf-8");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") { http_response_code(204); exit; }

$host = "localhost";
$db = "store_management";
$user = "root";
$password = ""; // Default XAMPP MySQL password. Change if you configured one.

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "Database connection failed. Check MySQL and api/index.php settings."]);
    exit;
}

function body() { return json_decode(file_get_contents("php://input"), true) ?? []; }
function send($data, $code=200) { http_response_code($code); echo json_encode($data); exit; }
function required($data, $fields) {
    foreach ($fields as $field) if (!isset($data[$field]) || trim((string)$data[$field]) === "") send(["error" => "$field is required"], 422);
}
$method = $_SERVER["REQUEST_METHOD"];
$resource = $_GET["resource"] ?? "dashboard";
$id = isset($_GET["id"]) ? (int)$_GET["id"] : 0;

try {
    if ($resource === "dashboard" && $method === "GET") {
        $products = $pdo->query("SELECT * FROM products ORDER BY id DESC")->fetchAll();
        $customers = $pdo->query("SELECT * FROM customers ORDER BY id DESC")->fetchAll();
        $sales = $pdo->query("SELECT s.id, s.customer_id, c.name AS customer, s.sale_date AS date, s.status,
            COALESCE(SUM(si.quantity),0) AS items, COALESCE(SUM(si.quantity*si.unit_price),0) AS total
            FROM sales s JOIN customers c ON c.id=s.customer_id LEFT JOIN sale_items si ON si.sale_id=s.id
            GROUP BY s.id ORDER BY s.id DESC")->fetchAll();
        $stats = $pdo->query("SELECT
            (SELECT COALESCE(SUM(si.quantity*si.unit_price),0) FROM sale_items si JOIN sales s ON s.id=si.sale_id WHERE s.status='Completed') AS totalRevenue,
            (SELECT COUNT(*) FROM sales WHERE status='Completed') AS totalOrders,
            (SELECT COUNT(*) FROM products) AS totalProducts,
            (SELECT COUNT(*) FROM products WHERE stock <= 10) AS lowStockItems")->fetch();
        $monthly = $pdo->query("SELECT DATE_FORMAT(s.sale_date,'%b') AS month, COALESCE(SUM(si.quantity*si.unit_price),0) AS amount
            FROM sales s LEFT JOIN sale_items si ON si.sale_id=s.id WHERE YEAR(s.sale_date)=YEAR(CURDATE())
            GROUP BY MONTH(s.sale_date), DATE_FORMAT(s.sale_date,'%b') ORDER BY MONTH(s.sale_date)")->fetchAll();
        send(["products"=>$products,"customers"=>$customers,"sales"=>$sales,"stats"=>$stats,"monthlySales"=>$monthly]);
    }

    if ($resource === "products") {
        if ($method === "GET") send($pdo->query("SELECT * FROM products ORDER BY id DESC")->fetchAll());
        if ($method === "POST") {
            $d=body(); required($d,["name","category","price","stock"]);
            $q=$pdo->prepare("INSERT INTO products(name,category,price,stock) VALUES(?,?,?,?)");
            $q->execute([trim($d["name"]),trim($d["category"]),(float)$d["price"],(int)$d["stock"]]);
            send(["message"=>"Product created","id"=>$pdo->lastInsertId()],201);
        }
        if ($method === "PUT") {
            $d=body(); required($d,["name","category","price","stock"]);
            $q=$pdo->prepare("UPDATE products SET name=?,category=?,price=?,stock=? WHERE id=?");
            $q->execute([trim($d["name"]),trim($d["category"]),(float)$d["price"],(int)$d["stock"],$id]);
            send(["message"=>"Product updated"]);
        }
        if ($method === "DELETE") {
            $q=$pdo->prepare("DELETE FROM products WHERE id=?"); $q->execute([$id]);
            send(["message"=>"Product deleted"]);
        }
    }

    if ($resource === "customers") {
        if ($method === "GET") send($pdo->query("SELECT c.*, COUNT(DISTINCT s.id) AS orders,
            COALESCE(SUM(CASE WHEN s.status='Completed' THEN si.quantity*si.unit_price ELSE 0 END),0) AS spent
            FROM customers c LEFT JOIN sales s ON s.customer_id=c.id LEFT JOIN sale_items si ON si.sale_id=s.id
            GROUP BY c.id ORDER BY c.id DESC")->fetchAll());
        if ($method === "POST") {
            $d=body(); required($d,["name"]);
            $q=$pdo->prepare("INSERT INTO customers(name,email,phone) VALUES(?,?,?)");
            $q->execute([trim($d["name"]),$d["email"]??null,$d["phone"]??null]);
            send(["message"=>"Customer created","id"=>$pdo->lastInsertId()],201);
        }
        if ($method === "PUT") {
            $d=body(); required($d,["name"]);
            $q=$pdo->prepare("UPDATE customers SET name=?,email=?,phone=? WHERE id=?");
            $q->execute([trim($d["name"]),$d["email"]??null,$d["phone"]??null,$id]);
            send(["message"=>"Customer updated"]);
        }
        if ($method === "DELETE") {
            $check=$pdo->prepare("SELECT COUNT(*) FROM sales WHERE customer_id=?"); $check->execute([$id]);
            if ($check->fetchColumn()) send(["error"=>"This customer has sales. Keep the customer record to preserve transaction history."],409);
            $q=$pdo->prepare("DELETE FROM customers WHERE id=?"); $q->execute([$id]);
            send(["message"=>"Customer deleted"]);
        }
    }

    if ($resource === "sales") {
        if ($method === "GET") send($pdo->query("SELECT s.id,s.customer_id,c.name AS customer,s.sale_date AS date,s.status,
            COALESCE(SUM(si.quantity),0) AS items,COALESCE(SUM(si.quantity*si.unit_price),0) AS total
            FROM sales s JOIN customers c ON c.id=s.customer_id LEFT JOIN sale_items si ON si.sale_id=s.id
            GROUP BY s.id ORDER BY s.id DESC")->fetchAll());
        if ($method === "POST") {
            $d=body(); required($d,["customer_id","sale_date","items"]);
            if (!is_array($d["items"]) || count($d["items"])===0) send(["error"=>"Add at least one item"],422);
            $pdo->beginTransaction();
            $q=$pdo->prepare("INSERT INTO sales(customer_id,sale_date,status) VALUES(?,?,?)");
            $q->execute([(int)$d["customer_id"],$d["sale_date"],$d["status"]??"Completed"]);
            $saleId=$pdo->lastInsertId();
            $itemQ=$pdo->prepare("INSERT INTO sale_items(sale_id,product_id,quantity,unit_price) VALUES(?,?,?,?)");
            foreach ($d["items"] as $item) {
                $productId=(int)$item["product_id"]; $qty=(int)$item["quantity"];
                $p=$pdo->prepare("SELECT price,stock FROM products WHERE id=? FOR UPDATE"); $p->execute([$productId]); $product=$p->fetch();
                if (!$product || $qty<1) throw new Exception("Invalid product or quantity.");
                if (($d["status"]??"Completed")==="Completed" && (int)$product["stock"]<$qty) throw new Exception("Insufficient stock for product ID $productId.");
                $itemQ->execute([$saleId,$productId,$qty,(float)$product["price"]]);
                if (($d["status"]??"Completed")==="Completed") {
                    $u=$pdo->prepare("UPDATE products SET stock=stock-? WHERE id=?"); $u->execute([$qty,$productId]);
                }
            }
            $pdo->commit(); send(["message"=>"Sale created","id"=>$saleId],201);
        }
        if ($method === "PUT") {
            $d=body(); required($d,["status"]);
            if (!in_array($d["status"],["Completed","Pending","Cancelled"],true)) send(["error"=>"Invalid status"],422);
            $q=$pdo->prepare("UPDATE sales SET status=? WHERE id=?"); $q->execute([$d["status"],$id]);
            send(["message"=>"Sale status updated. Stock is not automatically adjusted when changing status."]);
        }
        if ($method === "DELETE") send(["error"=>"Sales cannot be deleted through this simple API because stock restoration needs a review."],409);
    }
    send(["error"=>"Unknown resource or unsupported method"],404);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(500);
    send(["error"=>$e instanceof PDOException ? "Database operation failed. Check constraints and table structure." : $e->getMessage()]);
}
