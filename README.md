# Inventory & Order Management API

A RESTful API built with Node.js, Express, and PostgreSQL for managing products and processing orders.

## Tech Stack
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- bcrypt
- dotenv

## Setup

### 1. Install dependencies
npm install

### 2. Create .env file

PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=inventory_db
DB_PORT=5432
JWT_SECRET=mysecretkey

### 3. Setup Database

Create database in PostgreSQL:

inventory_db

Run the SQL inside `schema.sql`.

### 4. Start Server

npm run dev

Server runs on:
http://localhost:5000

## API Endpoints

### Auth
POST /auth/register  
POST /auth/login  

### Products
POST /products  
GET /products  
GET /products/:id  
PUT /products/:id  
DELETE /products/:id  

### Orders
POST /orders  
GET /orders  
GET /orders/:id  

## Features
- JWT Authentication
- PostgreSQL transactions for orders
- Stock validation
- Modular project structure

## Author
Harihar Nayak
