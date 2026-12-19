CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO products (name, category, price) VALUES
  ('Wireless Mouse', 'Electronics', 24.99),
  ('Mechanical Keyboard', 'Electronics', 79.50),
  ('USB-C Hub', 'Electronics', 39.99),
  ('Notebook Set', 'Stationery', 12.00),
  ('Gel Pen Pack', 'Stationery', 8.49),
  ('Desk Organizer', 'Office', 18.75),
  ('LED Desk Lamp', 'Office', 32.00),
  ('Insulated Water Bottle', 'Accessories', 21.95),
  ('Canvas Backpack', 'Accessories', 46.50),
  ('Phone Stand', 'Accessories', 14.25);