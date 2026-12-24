-- Base dedatos
CREATE DATABASE bocatos_db;
GO

USE bocatos_db;
GO

--tabla productos
CREATE TABLE Products (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Reference NVARCHAR(50) NOT NULL UNIQUE,
    Price INT NOT NULL,
    Weight INT NOT NULL,
    Category NVARCHAR(100) NOT NULL,
    Stock INT NOT NULL DEFAULT 0,
    CreatedAt DATE NOT NULL
);
GO

--tabla ventas
CREATE TABLE Sales (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    ProductId INT NOT NULL,
    Quantity INT NOT NULL,
    SaleDate DATETIME2 NOT NULL DEFAULT GETDATE(),

    CONSTRAINT FK_Sales_Products
        FOREIGN KEY (ProductId)
        REFERENCES Products(Id)
);
GO

--tabla usuarios
CREATE TABLE Users (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Username NVARCHAR(50) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(100) NOT NULL
);
GO

--Usuario de prueba: admin / Bocatos123+ (solo se guarda el hash bcrypt de la clave)
INSERT INTO Users (Username, PasswordHash)
VALUES ('admin', '$2b$10$MeIWijJynLnb0.Cvw7g9Ce0KAsu6ipicGbwtx.IE8bE2ynCe7Lxz2');
GO

--Incersion de datos
INSERT INTO Products
    (Name, Reference, Price, Weight, Category, Stock, CreatedAt)
VALUES
    ('Cafe', 'CAF001', 5000, 250, 'Bebidas', 100, GETDATE()),
    ('Leche', 'LEC001', 4000, 1000, 'Lacteos', 50, GETDATE()),
    (N'Capuchino', 'CAP001', 6500, 300, N'Bebidas', 80, '2026-12-01'),
    (N'Chocolate Caliente', 'CHO001', 5500, 300, N'Bebidas', 60, '2026-12-01'),
    (N'Té Verde', 'TEV001', 3500, 250, N'Bebidas', 45, '2026-12-02'),
    (N'Jugo de Naranja', 'JUG001', 6000, 350, N'Bebidas', 30, '2026-12-02'),
    (N'Agua Mineral', 'AGU001', 2500, 600, N'Bebidas', 150, '2026-12-03'),
    (N'Gaseosa', 'GAS001', 3500, 400, N'Bebidas', 120, '2026-12-03'),
    (N'Croissant', 'CRO001', 4500, 90, N'Panadería', 25, '2026-12-05'),
    (N'Pan de Bono', 'PDB001', 2500, 80, N'Panadería', 40, '2026-12-05'),
    (N'Almojábana', 'ALM001', 2800, 85, N'Panadería', 35, '2026-12-06'),
    (N'Buñuelo', 'BUN001', 2000, 70, N'Panadería', 8, '2026-12-06'),
    (N'Torta de Chocolate', 'TOR001', 8500, 150, N'Postres', 12, '2026-12-08'),
    (N'Cheesecake', 'CHE001', 9500, 160, N'Postres', 5, '2026-12-08'),
    (N'Brownie', 'BRO001', 5000, 100, N'Postres', 20, '2026-12-09'),
    (N'Sándwich de Jamón', 'SAN001', 12000, 250, N'Bocatos', 18, '2026-12-10'),
    (N'Sándwich de Pollo', 'SAN002', 13500, 280, N'Bocatos', 15, '2026-12-10'),
    (N'Empanada de Carne', 'EMP001', 3000, 110, N'Bocatos', 50, '2026-12-12'),
    (N'Pastel de Pollo', 'PAS001', 4500, 130, N'Bocatos', 0, '2026-12-12'),
    (N'Queso Campesino', 'QUE001', 11000, 500, N'Lácteos', 22, '2026-12-15'),
    (N'Yogur de Fresa', 'YOG001', 4200, 200, N'Lácteos', 3, '2026-12-15'),
    (N'Ensalada de Frutas', 'ENS001', 9000, 350, N'Postres', 0, '2026-12-18');
GO