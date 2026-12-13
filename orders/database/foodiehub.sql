CREATE DATABASE IF NOT EXISTS foodiehub
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE foodiehub;

CREATE TABLE IF NOT EXISTS orders (
    order_id VARCHAR(40) NOT NULL,
    checkout_token CHAR(64) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    delivery_address VARCHAR(500) NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    delivery_charge DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    total_amount DECIMAL(12, 2) NOT NULL,
    order_status ENUM(
        'Order Placed',
        'Confirmed',
        'Preparing',
        'Out for Delivery',
        'Delivered'
    ) NOT NULL DEFAULT 'Order Placed',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (order_id),
    UNIQUE KEY uq_orders_checkout_token (checkout_token),
    KEY idx_orders_customer_phone (customer_phone),
    KEY idx_orders_status (order_status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_id VARCHAR(40) NOT NULL,
    food_id BIGINT UNSIGNED NULL,
    food_name VARCHAR(180) NOT NULL,
    quantity TINYINT UNSIGNED NOT NULL,
    unit_price DECIMAL(12, 2) NOT NULL,
    line_total DECIMAL(12, 2) NOT NULL,
    PRIMARY KEY (order_item_id),
    KEY idx_order_items_order_id (order_id),
    CONSTRAINT fk_order_items_order
        FOREIGN KEY (order_id) REFERENCES orders (order_id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
    payment_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    order_id VARCHAR(40) NOT NULL,
    payment_method ENUM('Cash on Delivery', 'Demo UPI', 'Demo Card') NOT NULL,
    payment_status ENUM('Pending', 'Paid', 'Failed') NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (payment_id),
    UNIQUE KEY uq_payments_order_id (order_id),
    CONSTRAINT fk_payments_order
        FOREIGN KEY (order_id) REFERENCES orders (order_id)
        ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB;
