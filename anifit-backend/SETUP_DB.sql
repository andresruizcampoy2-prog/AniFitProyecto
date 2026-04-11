-- Script para crear las tablas necesarias de AniFit

-- Tabla de usuarios (ya existe, incluida por referencia)
-- CREATE TABLE usuarios (
--   id INT PRIMARY KEY AUTO_INCREMENT,
--   username VARCHAR(255) UNIQUE NOT NULL,
--   password_hash VARCHAR(255) NOT NULL,
--   rol VARCHAR(50) DEFAULT 'user',
--   creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
-- );

-- Tabla de collares
CREATE TABLE IF NOT EXISTS collares (
  id INT PRIMARY KEY AUTO_INCREMENT,
  usuario_id INT NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  mac_address VARCHAR(17) UNIQUE,
  estado ENUM('online', 'offline', 'battery_low') DEFAULT 'offline',
  bateria INT DEFAULT 0,
  ubicacion_lat DECIMAL(10, 8),
  ubicacion_lon DECIMAL(11, 8),
  temperatura DECIMAL(5, 2),
  pulso INT,
  ultima_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

-- Tabla de registros históricos de sensores
CREATE TABLE IF NOT EXISTS sensores_historico (
  id INT PRIMARY KEY AUTO_INCREMENT,
  collar_id INT NOT NULL,
  temperatura DECIMAL(5, 2),
  pulso INT,
  ubicacion_lat DECIMAL(10, 8),
  ubicacion_lon DECIMAL(11, 8),
  bateria INT,
  registrado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (collar_id) REFERENCES collares(id) ON DELETE CASCADE,
  INDEX idx_collar_fecha (collar_id, registrado_en)
);

-- Tabla de alertas
CREATE TABLE IF NOT EXISTS alertas (
  id INT PRIMARY KEY AUTO_INCREMENT,
  collar_id INT NOT NULL,
  tipo ENUM('temperatura_alta', 'temperatura_baja', 'pulso_alto', 'pulso_bajo', 'bateria_baja', 'desconectado') NOT NULL,
  descripcion TEXT,
  leida BOOLEAN DEFAULT FALSE,
  creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (collar_id) REFERENCES collares(id) ON DELETE CASCADE,
  INDEX idx_collar_leida (collar_id, leida)
);

-- Inserts de ejemplo
INSERT INTO collares (usuario_id, nombre, mac_address, estado, bateria, temperatura, pulso)
VALUES 
  (1, 'Collar de Max', 'AA:BB:CC:DD:EE:01', 'online', 85, 38.5, 120),
  (1, 'Collar de Luna', 'AA:BB:CC:DD:EE:02', 'online', 72, 37.8, 95),
  (1, 'Collar de Rocky', 'AA:BB:CC:DD:EE:03', 'offline', 15, 36.2, 0);
