Byte Bites is an online food ordering web application. The `orders/` directory contains the PHP and MySQL Order and Payment module.

## Try the browser demo

Open the root `index.html` directly in a browser to try the sample menu, cart, checkout, and simulated payment flow. This standalone demo does not contact a server, save orders, or process payments.

## Order module setup

1. Copy `orders/` into a PHP-enabled web server document root (with PDO MySQL enabled) and import `orders/database/foodiehub.sql` into MySQL.
2. Set `FOODIEHUB_DB_HOST`, `FOODIEHUB_DB_NAME`, `FOODIEHUB_DB_USER`, and `FOODIEHUB_DB_PASSWORD` in the PHP server environment. Defaults are `127.0.0.1`, `foodiehub`, `root`, and an empty password.
3. Configure the Member 3 cart to use the same PHP session and expose its cart as `$_SESSION['cart']` (or `$_SESSION['cart_items']`). Each cart item should be an array with `name` or `food_name`, `price` (unit price), and `quantity` or `qty`; `food_id`, `product_id`, or `id` is optional. The module snapshots item names and prices from this server-side session and does not trust posted totals.
4. Open `orders/checkout.php` through the PHP web server. The order module uses a flat ₹40 delivery charge.

Demo UPI and card payments do not request or store payment credentials. Selecting the simulated failure leaves the cart unchanged. Configure the delivery team/admin workflow to update `orders.order_status` as an order progresses through the supported statuses.

For real order storage and tracking, use the PHP module in `orders/` with the server, database, and shared cart session configured above. The standalone browser demo is separate and does not submit orders to that module.