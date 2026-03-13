CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
 id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 email VARCHAR(255) UNIQUE NOT NULL,
 password VARCHAR(255) NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
 id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 name VARCHAR(255) NOT NULL,
 sku VARCHAR(100) UNIQUE NOT NULL,
 price DECIMAL NOT NULL,
 stock_quantity INTEGER NOT NULL CHECK (stock_quantity >= 0),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
 id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 total_amount DECIMAL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
 id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
 order_id UUID REFERENCES orders(id),
 product_id UUID REFERENCES products(id),
 quantity INTEGER,
 price DECIMAL
);