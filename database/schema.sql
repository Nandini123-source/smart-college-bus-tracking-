CREATE DATABASE IF NOT EXISTS smart_college_bus
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smart_college_bus;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','driver','student') NOT NULL,
  phone VARCHAR(25) NULL,
  roll_number VARCHAR(50) NULL UNIQUE,
  license_number VARCHAR(60) NULL UNIQUE,
  bus_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS routes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  route_name VARCHAR(120) NOT NULL,
  start_point VARCHAR(150) NOT NULL,
  end_point VARCHAR(150) NOT NULL,
  stops TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS buses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bus_number VARCHAR(40) NOT NULL UNIQUE,
  registration_number VARCHAR(50) NOT NULL UNIQUE,
  capacity INT NOT NULL,
  route_id INT NULL,
  driver_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_bus_route FOREIGN KEY (route_id) REFERENCES routes(id) ON DELETE SET NULL,
  CONSTRAINT fk_bus_driver FOREIGN KEY (driver_id) REFERENCES users(id) ON DELETE SET NULL
);

ALTER TABLE users
  ADD CONSTRAINT fk_user_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE SET NULL;

CREATE TABLE IF NOT EXISTS bus_locations (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  bus_id INT NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  accuracy_m DECIMAL(8,2) NULL,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_bus_recorded (bus_id, recorded_at),
  CONSTRAINT fk_location_bus FOREIGN KEY (bus_id) REFERENCES buses(id) ON DELETE CASCADE
);

-- Create the first admin using: npm run create-admin (see backend README).
