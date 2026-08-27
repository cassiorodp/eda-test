-- Initialization script for wallet DB

CREATE DATABASE IF NOT EXISTS wallet DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE wallet;

CREATE TABLE IF NOT EXISTS clients (
  id VARCHAR(255) PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  created_at DATETIME
);

CREATE TABLE IF NOT EXISTS accounts (
  id VARCHAR(255) PRIMARY KEY,
  client_id VARCHAR(255),
  balance DECIMAL(20,4),
  created_at DATETIME,
  FOREIGN KEY (client_id) REFERENCES clients(id)
);

CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(255) PRIMARY KEY,
  account_id_from VARCHAR(255),
  account_id_to VARCHAR(255),
  amount DECIMAL(20,4),
  created_at DATETIME
);

-- Seeds for wallet
INSERT IGNORE INTO clients (id, name, email, created_at) VALUES ('c1', 'Alice', 'alice@example.com', NOW());
INSERT IGNORE INTO clients (id, name, email, created_at) VALUES ('c2', 'Bob', 'bob@example.com', NOW());

INSERT IGNORE INTO accounts (id, client_id, balance, created_at) VALUES ('account-1', 'c1', 1000.0, NOW());
INSERT IGNORE INTO accounts (id, client_id, balance, created_at) VALUES ('account-2', 'c2', 500.0, NOW());
