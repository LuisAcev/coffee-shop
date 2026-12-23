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

--Incersion de datos
INSERT INTO Products
    (Name, Reference, Price, Weight, Category, Stock, CreatedAt)
VALUES
    ('Cafe', 'CAF001', 5000, 250, 'Bebidas', 100, GETDATE()),
    ('Leche', 'LEC001', 4000, 1000, 'Lacteos', 50, GETDATE());
GO