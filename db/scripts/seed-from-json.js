'use strict';

const { readFileSync, mkdirSync } = require('node:fs');
const { join, dirname } = require('node:path');
const { DatabaseSync } = require('node:sqlite');

// Paths relative to this script (db/scripts/ → db/)
const root = join(__dirname, '..');
const jsonDir = join(root, 'json');
const dbPath = process.env.DATABASE_URL || join(root, 'app.db');

mkdirSync(dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  PRAGMA foreign_keys = OFF;

  DROP TABLE IF EXISTS order_items;
  DROP TABLE IF EXISTS orders;
  DROP TABLE IF EXISTS customers;
  DROP TABLE IF EXISTS employees;
  DROP TABLE IF EXISTS products;

  CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    category TEXT NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    image_url TEXT
  );

  CREATE TABLE customers (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    city TEXT,
    email TEXT,
    phone TEXT,
    referred_by INTEGER,
    FOREIGN KEY (referred_by) REFERENCES customers(id)
  );

  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    order_date TEXT NOT NULL,
    status TEXT NOT NULL,
    shipped_date TEXT,
    notes TEXT,
    FOREIGN KEY (customer_id) REFERENCES customers(id)
  );

  CREATE TABLE order_items (
    id INTEGER PRIMARY KEY,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price_cents INTEGER NOT NULL,
    discount_cents INTEGER,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  CREATE TABLE employees (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    title TEXT NOT NULL,
    department TEXT,
    salary INTEGER NOT NULL,
    hire_date TEXT,
    city TEXT,
    manager_id INTEGER,
    FOREIGN KEY (manager_id) REFERENCES employees(id)
  );
`);

function loadJson(table) {
  const file = join(jsonDir, `${table}.json`);
  const rows = JSON.parse(readFileSync(file, 'utf8'));
  if (!Array.isArray(rows)) {
    throw new Error(`${file} must be a JSON array`);
  }
  return rows;
}

function seedTable(table, rows) {
  if (rows.length === 0) {
    console.log(`${table}: 0 rows (skipped)`);
    return;
  }

  const columns = Object.keys(rows[0]);
  const placeholders = columns.map(() => '?').join(', ');
  const sql = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`;
  const stmt = db.prepare(sql);

  for (const row of rows) {
    stmt.run(...columns.map((col) => (row[col] ?? null)));
  }

  console.log(`${table}: ${rows.length} rows inserted`);
}

// Insert in FK-safe order, all in one transaction
db.exec('BEGIN');
try {
  seedTable('products', loadJson('products'));
  seedTable('customers', loadJson('customers'));
  seedTable('employees', loadJson('employees'));
  seedTable('orders', loadJson('orders'));
  seedTable('order_items', loadJson('order_items'));
  db.exec('COMMIT');
} catch (err) {
  db.exec('ROLLBACK');
  throw err;
}

db.exec('PRAGMA foreign_keys = ON');

for (const table of ['products', 'customers', 'employees', 'orders', 'order_items']) {
  const { n } = db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get();
  console.log(`verify ${table}: ${n}`);
}

db.close();
console.log(`\nDone. Database: ${dbPath}`);