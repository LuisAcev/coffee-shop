import { getPool, sql } from "../DB/connection.js";

const MAX_INT = 2147483647;
const isPositiveInt = (value) =>
  Number.isInteger(value) && value > 0 && value <= MAX_INT;

// Lista de ventas, de la más reciente a la más antigua
export const getSales = async (req, res) => {
  try {
    const result = await getPool().request().query(`
      SELECT s.Id, s.ProductId, p.Name AS ProductName, p.Reference, s.Quantity, s.SaleDate
      FROM Sales s
      JOIN Products p ON p.Id = s.ProductId
      ORDER BY s.Id DESC
    `);

    res.status(200).json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al consultar las ventas" });
  }
};

// Registra una venta y descuenta el stock
export const createSale = async (req, res) => {
  const { productId, quantity } = req.body ?? {};

  if (!isPositiveInt(productId) || !isPositiveInt(quantity)) {
    return res.status(400).json({
      message: "productId y quantity deben ser enteros mayores a cero",
    });
  }

  // Transacción: se descuenta el stock y se registra la venta, o no se hace nada
  const transaction = new sql.Transaction(getPool());
  let started = false;

  try {
    await transaction.begin();
    started = true;

    // Solo descuenta si alcanza el stock, aunque haya dos ventas a la vez
    const updated = await transaction
      .request()
      .input("productId", sql.Int, productId)
      .input("quantity", sql.Int, quantity).query(`
        UPDATE Products
        SET Stock = Stock - @quantity
        OUTPUT INSERTED.Stock AS stock
        WHERE Id = @productId AND Stock >= @quantity
      `);

    if (updated.recordset.length === 0) {
      const product = await transaction
        .request()
        .input("productId", sql.Int, productId)
        .query("SELECT Stock FROM Products WHERE Id = @productId");

      await transaction.rollback();
      started = false;

      if (product.recordset.length === 0) {
        return res.status(404).json({ message: "Producto no encontrado" });
      }

      const { Stock } = product.recordset[0];
      return res.status(409).json({
        message:
          Stock > 0
            ? `No es posible realizar la venta: solo hay ${Stock} en stock`
            : "No es posible realizar la venta: el producto no tiene stock",
        stock: Stock,
      });
    }

    const sale = await transaction
      .request()
      .input("productId", sql.Int, productId)
      .input("quantity", sql.Int, quantity).query(`
        INSERT INTO Sales (ProductId, Quantity)
        OUTPUT INSERTED.Id AS id
        VALUES (@productId, @quantity)
      `);

    await transaction.commit();
    started = false;

    res.status(201).json({
      message: "Venta registrada correctamente",
      id: sale.recordset[0].id,
      stock: updated.recordset[0].stock,
    });
  } catch (err) {
    console.error(err);
    if (started) await transaction.rollback().catch(() => {});
    res.status(500).json({ message: "Error al registrar la venta" });
  }
};
