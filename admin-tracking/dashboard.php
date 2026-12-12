
<?php
require_once __DIR__ . '/../orders/config/order_helpers.php';

// Protect the dashboard.
// Admin login will be created in our next step.
if (empty($_SESSION['admin_logged_in'])) {
    header('Location: login.php');
    exit;
}

$pdo = order_database();

// Search by Order ID
$search = trim($_GET['search'] ?? '');

$statuses = [
    'Order Placed',
    'Confirmed',
    'Preparing',
    'Out for Delivery',
    'Delivered'
];

// Dashboard statistics
$stats = [];

foreach ($statuses as $status) {
    $stmt = $pdo->prepare(
        "SELECT COUNT(*) FROM orders WHERE order_status = ?"
    );
    $stmt->execute([$status]);

    $stats[$status] = (int) $stmt->fetchColumn();
}

$totalOrders = array_sum($stats);

// Fetch recent orders
$sql = "SELECT order_id, customer_name, customer_phone,
               total_amount, order_status, created_at
        FROM orders";

$params = [];

if ($search !== '') {
    $sql .= " WHERE CAST(order_id AS CHAR) LIKE ?";
    $params[] = "%{$search}%";
}

$sql .= " ORDER BY created_at DESC LIMIT 50";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$orders = $stmt->fetchAll(PDO::FETCH_ASSOC);

function admin_escape($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Byte-Bites | Admin Dashboard</title>

    <link rel="stylesheet" href="assets/css/admin.css">
</head>

<body>

<div class="dashboard">

    <header class="topbar">
        <div>
            <h1>Byte-Bites</h1>
            <p>Order Tracking Admin Panel</p>
        </div>

        <a href="logout.php" class="logout-btn">Logout</a>
    </header>

    <main class="content">

        <h2>Dashboard Overview</h2>

        <section class="stats-grid">

            <div class="stat-card">
                <h3>Total Orders</h3>
                <p><?= $totalOrders ?></p>
            </div>

            <?php foreach ($statuses as $status): ?>
                <div class="stat-card">
                    <h3><?= admin_escape($status) ?></h3>
                    <p><?= $stats[$status] ?></p>
                </div>
            <?php endforeach; ?>

        </section>

        <section class="orders-section">

            <div class="section-heading">
                <h2>Recent Orders</h2>
            </div>

            <form method="GET" class="search-form">
                <input
                    type="text"
                    name="search"
                    placeholder="Search Order ID..."
                    value="<?= admin_escape($search) ?>"
                >

                <button type="submit">Search</button>

                <a href="dashboard.php">Clear</a>
            </form>

            <div class="table-wrapper">

                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Phone</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Order Date</th>
                        </tr>
                    </thead>

                    <tbody>

                    <?php if (count($orders) > 0): ?>

                        <?php foreach ($orders as $order): ?>
                            <tr>
                                <td>
                                    #<?= admin_escape($order['order_id']) ?>
                                </td>

                                <td>
                                    <?= admin_escape($order['customer_name']) ?>
                                </td>

                                <td>
                                    <?= admin_escape($order['customer_phone']) ?>
                                </td>

                                <td>
                                    ₹<?= number_format(
                                        (float)$order['total_amount'], 2
                                    ) ?>
                                </td>

                                <td>
                                    <span class="status">
                                        <?= admin_escape($order['order_status']) ?>
                                    </span>
                                </td>

                                <td>
                                    <?= admin_escape($order['created_at']) ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>

                    <?php else: ?>

                        <tr>
                            <td colspan="6">No orders found.</td>
                        </tr>

                    <?php endif; ?>

                    </tbody>
                </table>

            </div>

        </section>

    </main>

</div>

</body>
</html>
