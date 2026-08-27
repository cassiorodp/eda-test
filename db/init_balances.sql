-- Initialization script for balances DB

CREATE DATABASE IF NOT EXISTS balances DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE balances;

CREATE TABLE IF NOT EXISTS balances (
  account_id VARCHAR(255) PRIMARY KEY,
  balance DECIMAL(20,4)
);

-- Seeds for balances
INSERT IGNORE INTO balances (account_id, balance) VALUES ('account-1', 1000.0);
INSERT IGNORE INTO balances (account_id, balance) VALUES ('account-2', 500.0);
