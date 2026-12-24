USE bocatos_db;
GO

-- 1. Producto que más stock tiene
-- WITH TIES incluye todos los productos si hay empate
SELECT TOP 1 WITH TIES
    Id, Name, Reference, Stock
FROM Products
ORDER BY Stock DESC;
GO

-- 2. Producto más vendido (suma de unidades de todas sus ventas)
SELECT TOP 1 WITH TIES
    p.Id, p.Name, p.Reference, SUM(s.Quantity) AS TotalSold
FROM Sales s
JOIN Products p ON p.Id = s.ProductId
GROUP BY p.Id, p.Name, p.Reference
ORDER BY SUM(s.Quantity) DESC;
GO
