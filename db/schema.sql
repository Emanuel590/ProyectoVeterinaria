erDiagram
  ROLES {
    int id PK
    string nombre
    string descripcion
    datetime creado_en
    datetime actualizado_en
    string creado_por
    string actualizado_por
    string origen
    string motivo_cambio
  }

  USUARIOS {
    int id PK
    string username
    string email
    string password_hash
    boolean activo
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
    int cliente_id FK
    int empleado_id FK
  }

  USUARIO_ROLES {
    int usuario_id FK
    int rol_id FK
  }

  SESIONES {
    int id PK
    int usuario_id FK
    string token
    datetime creado_en
    datetime expira_en
    boolean activo
    string origen
  }

  CLIENTES {
    int id PK
    string nombre
    string identificacion
    string telefono
    string email
    string direccion
    string estado
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  EMPLEADOS {
    int id PK
    string nombre
    string puesto
    string telefono
    string email
    string estado
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  MASCOTAS {
    int id PK
    string nombre
    string especie
    string raza
    int edad
    int cliente_id FK
    string estado
    date fecha_registro
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  HISTORIAL_CLINICO {
    int id PK
    int mascota_id FK
    date fecha
    string tipo
    string diagnostico
    string veterinario
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  VACUNAS {
    int id PK
    int mascota_id FK
    string tipo_vacuna
    date fecha_aplicacion
    date proxima_dosis
    string veterinario
    string observaciones
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  CITAS {
    int id PK
    int mascota_id FK
    int cliente_id FK
    int empleado_id FK
    datetime fecha
    string motivo
    string estado
    datetime creado_en
    datetime actualizado_en
    datetime eliminado_en
    string creado_por
    string actualizado_por
    string eliminado_por
    string origen
    string motivo_cambio
  }

  USUARIOS ||--o{ USUARIO_ROLES : asigna
  ROLES ||--o{ USUARIO_ROLES : contiene

  USUARIOS ||--o{ SESIONES : tiene

  CLIENTES ||--o{ MASCOTAS : posee
  MASCOTAS ||--o{ HISTORIAL_CLINICO : registra
  MASCOTAS ||--o{ VACUNAS : aplica

  MASCOTAS ||--o{ CITAS : agenda
  CLIENTES ||--o{ CITAS : solicita
  EMPLEADOS ||--o{ CITAS : atiende

  CLIENTES ||--o{ USUARIOS : referencia
  EMPLEADOS ||--o{ USUARIOS : referencia
-- ProyectoVeterinaria - Modelo Entidad-Relación para SQL Server / MySQL compatible
-- Nota: Ajusta tipos (VARCHAR tamaños, DATETIME vs TIMESTAMP) según tu motor.

-- ========================
-- Sección: Autenticación
-- ========================
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(50) NOT NULL UNIQUE,
  descripcion VARCHAR(255)
);
-- SQL Server schema for ProyectoVeterinaria (módulos actuales)
IF DB_ID(N'ProyectoVeterinaria') IS NULL
BEGIN
  CREATE DATABASE ProyectoVeterinaria;
END;

USE ProyectoVeterinaria;

-- Authentication
CREATE TABLE dbo.roles (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(50) NOT NULL UNIQUE,
  descripcion NVARCHAR(255) NULL,
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL
);

CREATE TABLE dbo.usuarios (
  id INT IDENTITY(1,1) PRIMARY KEY,
  username NVARCHAR(60) NOT NULL UNIQUE,
  email NVARCHAR(120) NOT NULL UNIQUE,
  password_hash NVARCHAR(255) NOT NULL,
  activo BIT NOT NULL DEFAULT(1),
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  cliente_id INT NULL,
  empleado_id INT NULL
);

CREATE TABLE dbo.usuario_roles (
  usuario_id INT NOT NULL,
  rol_id INT NOT NULL,
  CONSTRAINT pk_usuario_roles PRIMARY KEY (usuario_id, rol_id),
  CONSTRAINT fk_usuario_roles_usuario FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id),
  CONSTRAINT fk_usuario_roles_rol FOREIGN KEY (rol_id) REFERENCES dbo.roles(id)
);

CREATE TABLE dbo.sesiones (
  id INT IDENTITY(1,1) PRIMARY KEY,
  usuario_id INT NOT NULL,
  token NVARCHAR(255) NOT NULL UNIQUE,
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  expira_en DATETIME2(0) NULL,
  activo BIT NOT NULL DEFAULT(1),
  origen NVARCHAR(60) NULL,
  CONSTRAINT fk_sesiones_usuario FOREIGN KEY (usuario_id) REFERENCES dbo.usuarios(id)
);

-- Clientes y Empleados
CREATE TABLE dbo.clientes (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(120) NOT NULL,
  identificacion NVARCHAR(40) NULL,
  telefono NVARCHAR(30) NULL,
  email NVARCHAR(120) NULL,
  direccion NVARCHAR(255) NULL,
  estado NVARCHAR(10) NOT NULL DEFAULT('Activo'),
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT chk_clientes_estado CHECK (estado IN ('Activo','Inactivo'))
);

CREATE TABLE dbo.empleados (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(120) NOT NULL,
  puesto NVARCHAR(80) NOT NULL,
  telefono NVARCHAR(30) NULL,
  email NVARCHAR(120) NULL,
  estado NVARCHAR(10) NOT NULL DEFAULT('Activo'),
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT chk_empleados_estado CHECK (estado IN ('Activo','Inactivo'))
);

ALTER TABLE dbo.usuarios
  ADD CONSTRAINT fk_usuarios_cliente FOREIGN KEY (cliente_id) REFERENCES dbo.clientes(id);
ALTER TABLE dbo.usuarios
  ADD CONSTRAINT fk_usuarios_empleado FOREIGN KEY (empleado_id) REFERENCES dbo.empleados(id);

-- Mascotas
CREATE TABLE dbo.mascotas (
  id INT IDENTITY(1,1) PRIMARY KEY,
  nombre NVARCHAR(80) NOT NULL,
  especie NVARCHAR(40) NOT NULL,
  raza NVARCHAR(80) NULL,
  edad INT NOT NULL,
  cliente_id INT NOT NULL,
  estado NVARCHAR(10) NOT NULL DEFAULT('Activa'),
  fecha_registro DATE NOT NULL,
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT fk_mascotas_cliente FOREIGN KEY (cliente_id) REFERENCES dbo.clientes(id),
  CONSTRAINT chk_mascotas_estado CHECK (estado IN ('Activa','Inactiva','Fallecida'))
);

CREATE TABLE dbo.historial_clinico (
  id INT IDENTITY(1,1) PRIMARY KEY,
  mascota_id INT NOT NULL,
  fecha DATE NOT NULL,
  tipo NVARCHAR(12) NOT NULL,
  diagnostico NVARCHAR(255) NOT NULL,
  veterinario NVARCHAR(120) NOT NULL,
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT fk_historial_mascota FOREIGN KEY (mascota_id) REFERENCES dbo.mascotas(id),
  CONSTRAINT chk_historial_tipo CHECK (tipo IN ('Consulta','Tratamiento','Vacuna'))
);

CREATE TABLE dbo.vacunas (
  id INT IDENTITY(1,1) PRIMARY KEY,
  mascota_id INT NOT NULL,
  tipo_vacuna NVARCHAR(80) NOT NULL,
  fecha_aplicacion DATE NOT NULL,
  proxima_dosis DATE NULL,
  veterinario NVARCHAR(120) NOT NULL,
  observaciones NVARCHAR(255) NULL,
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT fk_vacunas_mascota FOREIGN KEY (mascota_id) REFERENCES dbo.mascotas(id)
);

-- Citas
CREATE TABLE dbo.citas (
  id INT IDENTITY(1,1) PRIMARY KEY,
  mascota_id INT NOT NULL,
  cliente_id INT NOT NULL,
  empleado_id INT NULL,
  fecha DATETIME2(0) NOT NULL,
  motivo NVARCHAR(255) NULL,
  estado NVARCHAR(12) NOT NULL DEFAULT('Programada'),
  creado_en DATETIME2(0) NOT NULL DEFAULT(SYSUTCDATETIME()),
  actualizado_en DATETIME2(0) NULL,
  eliminado_en DATETIME2(0) NULL,
  creado_por NVARCHAR(60) NULL,
  actualizado_por NVARCHAR(60) NULL,
  eliminado_por NVARCHAR(60) NULL,
  origen NVARCHAR(60) NULL,
  motivo_cambio NVARCHAR(255) NULL,
  CONSTRAINT fk_citas_mascota FOREIGN KEY (mascota_id) REFERENCES dbo.mascotas(id),
  CONSTRAINT fk_citas_cliente FOREIGN KEY (cliente_id) REFERENCES dbo.clientes(id),
  CONSTRAINT fk_citas_empleado FOREIGN KEY (empleado_id) REFERENCES dbo.empleados(id),
  CONSTRAINT chk_citas_estado CHECK (estado IN ('Programada','Completada','Cancelada'))
);

-- Índices
CREATE INDEX idx_mascotas_cliente ON dbo.mascotas(cliente_id);
CREATE INDEX idx_historial_mascota_fecha ON dbo.historial_clinico(mascota_id, fecha);
CREATE INDEX idx_vacunas_mascota_fecha ON dbo.vacunas(mascota_id, fecha_aplicacion);
CREATE INDEX idx_citas_mascota_fecha ON dbo.citas(mascota_id, fecha);
CREATE INDEX idx_vacunas_mascota_fecha ON vacunas(mascota_id, fecha_aplicacion);
CREATE INDEX idx_citas_mascota_fecha ON citas(mascota_id, fecha);
CREATE INDEX idx_productos_categoria ON productos(categoria_id);
CREATE INDEX idx_facturas_cliente_fecha ON facturas(cliente_id, fecha);
CREATE INDEX idx_cxc_cliente_estado ON cuentas_por_cobrar(cliente_id, estado);
CREATE INDEX idx_cobros_factura_fecha ON cobros(factura_id, fecha);
CREATE INDEX idx_transacciones_tipo_fecha ON transacciones_financieras(tipo, fecha);

-- ========================
-- Comentarios y notas de diseño
-- ========================
-- 1) usuarios.username / email únicos; password almacenado como hash.
-- 2) usuarios enlaza opcionalmente al cliente o empleado para uso del sistema.
-- 3) mascotas pertenece a clientes; historial/vacunas referencian mascota.
-- 4) citas relaciona mascota, cliente y opcionalmente empleado (veterinario).
-- 5) inventario con productos, categorías y movimientos; detalle de factura puede enlazar producto.
-- 6) finanzas: facturas, cuentas por cobrar, cobros, y transacciones generales.
-- 7) ENUMs pueden reemplazarse por tablas catálogo si el motor no soporta ENUM.
-- 8) Ajustar ON DELETE/UPDATE según reglas de negocio (ej. ON DELETE RESTRICT para preservar integridad).
