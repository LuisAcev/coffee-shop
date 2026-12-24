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

--Insercion de productos (IDENTITY_INSERT permite conservar sus Id)
SET IDENTITY_INSERT Products ON;
INSERT INTO Products
    (Id, Name, Reference, Price, Weight, Category, Stock, CreatedAt)
VALUES
    (1, N'Cafe', N'CAF001', 5000, 250, N'Bebidas', 83, '2026-12-24'),
    (2, N'Leche', N'LEC001', 4000, 1000, N'Lacteos', 50, '2026-12-24'),
    (3, N'Capuchino', N'CAP001', 6500, 300, N'Bebidas', 74, '2026-12-01'),
    (5, N'Té Verde', N'TEV001', 3500, 250, N'Bebidas', 45, '2026-12-02'),
    (6, N'Jugo de Naranja', N'JUG001', 6000, 350, N'Bebidas', 30, '2026-12-02'),
    (7, N'Agua Mineral', N'AGU001', 2500, 600, N'Bebidas', 140, '2026-12-03'),
    (8, N'Gaseosa', N'GAS001', 3500, 400, N'Bebidas', 120, '2026-12-03'),
    (9, N'Croissant', N'CRO001', 4500, 90, N'Panadería', 21, '2026-12-05'),
    (10, N'Pan de Bono', N'PDB001', 2500, 80, N'Panadería', 40, '2026-12-05'),
    (11, N'Almojábana', N'ALM001', 2800, 85, N'Panadería', 35, '2026-12-06'),
    (12, N'Buñuelo', N'BUN001', 2000, 70, N'Panadería', 8, '2026-12-06'),
    (13, N'Torta de Chocolate', N'TOR001', 8500, 150, N'Postres', 12, '2026-12-08'),
    (14, N'Cheesecake', N'CHE001', 9500, 160, N'Postres', 5, '2026-12-08'),
    (15, N'Brownie', N'BRO001', 5000, 100, N'Postres', 17, '2026-12-09'),
    (16, N'Sándwich de Jamón', N'SAN001', 12000, 250, N'Bocatos', 18, '2026-12-10'),
    (17, N'Sándwich de Pollo', N'SAN002', 13500, 280, N'Bocatos', 15, '2026-12-10'),
    (18, N'Empanada de Carne', N'EMP001', 3000, 110, N'Bocatos', 50, '2026-12-12'),
    (19, N'Pastel de Pollo', N'PAS001', 4500, 130, N'Bocatos', 0, '2026-12-12'),
    (20, N'Queso Campesino', N'QUE001', 11000, 500, N'Lácteos', 22, '2026-12-15'),
    (21, N'Yogur de Fresa', N'YOG001', 4200, 200, N'Lácteos', 3, '2026-12-15'),
    (22, N'Ensalada de Frutas', N'ENS001', 9000, 350, N'Postres', 0, '2026-12-18'),
    (34, N'Chocolate', N'CAP0030', 5000, 500, N'cafeteria', 10, '2026-12-24');
SET IDENTITY_INSERT Products OFF;
GO

--Insercion de ventas de ejemplo (el stock de arriba ya las tiene descontadas)
INSERT INTO Sales
    (ProductId, Quantity, SaleDate)
VALUES
    (1, 8, '2026-12-24T16:16:45'),
    (9, 4, '2026-12-24T16:16:45'),
    (3, 6, '2026-12-24T16:16:45'),
    (7, 10, '2026-12-24T16:16:45'),
    (1, 5, '2026-12-24T16:16:45'),
    (15, 3, '2026-12-24T16:16:45'),
    (1, 4, '2026-12-24T16:21:15');
GO
