import { response } from "express";
import sql from "mssql";
import { getPool } from "../DB/connection.js";

//Get
export const getProducts = async (req, res = response) => {
  try {
    const pool = getPool();
    const result = await pool.request().query("SELECT * FROM Products");

    res.status(200).json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: `Error: ${err}`,
    });
  }
};

//Get by ID
export const getProductById = async (req, res = response) => {
  try {
    const { id } = req.params;

    const result = await sql
      .connect()
      .then((pool) =>
        pool
          .request()
          .input("id", sql.Int, Number(id))
          .query("SELECT * FROM Products WHERE Id = @id"),
      );

    if (result.recordset.length === 0) {
      return res.status(404).json({
        message: "Producto no Encontrado",
      });
    }

    res.status(200).json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: `Error: ${err}`,
    });
  }
};

// Create a product
export const createProduct = async (req, res) => {
  try {
    const pool = getPool();

    const { name, reference, price, weight, category, stock, createdAt } =
      req.body;

    const result = await pool
      .request()
      .input("name", sql.NVarChar(100), name)
      .input("reference", sql.NVarChar(50), reference)
      .input("price", sql.Int, price)
      .input("weight", sql.Int, weight)
      .input("category", sql.NVarChar(100), category)
      .input("stock", sql.Int, stock)
      .input("createdAt", sql.Date, createdAt).query(`
        INSERT INTO Products
          (Name, Reference, Price, Weight, Category, Stock, CreatedAt)
        OUTPUT INSERTED.Id AS id
        VALUES
          (@name, @reference, @price, @weight, @category, @stock, @createdAt)
      `);

    res.status(201).json({
      message: "Product created successfully",
      id: result.recordset[0].id,
    });
  } catch (err) {
    console.error(err);

    if (err.number === 2627 || err.number === 2601) {
      return res.status(409).json({
        message: "Product reference already exists",
      });
    }

    res.status(500).json({ message: "Error creating product" });
  }
};

// Update a product
export const updateProduct = async (req, res = response) => {
  try {
    const pool = getPool();
    const { id } = req.params;

    const { name, reference, price, weight, category, stock, createdAt } =
      req.body;

    const result = await pool
      .request()
      .input("id", sql.Int, Number(id))
      .input("name", sql.NVarChar(100), name)
      .input("reference", sql.NVarChar(50), reference)
      .input("price", sql.Int, price)
      .input("weight", sql.Int, weight)
      .input("category", sql.NVarChar(100), category)
      .input("stock", sql.Int, stock)
      .input("createdAt", sql.Date, createdAt).query(`
                UPDATE Products
                SET
                    Name = @name,
                    Reference = @reference,
                    Price = @price,
                    Weight = @weight,
                    Category = @category,
                    Stock = @stock,
                    CreatedAt = @createdAt
                WHERE Id = @id
            `);

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: "Producto no Encontrado",
      });
    }

    res.status(200).json({
      message: "Producto Actualizado Correctamente",
    });
  } catch (err) {
    console.error(err);

    // Referencia repetida
    if (err.number === 2627 || err.number === 2601) {
      return res.status(409).json({
        message: "Ya existe un producto con esa referencia",
      });
    }

    res.status(500).json({
      message: `Error: ${err}`,
    });
  }
};

// Delete a product
export const deleteProduct = async (req, res) => {
  try {
    const pool = getPool();
    const { id } = req.params;

    const result = await pool.request().input("id", sql.Int, Number(id)).query(`
        DELETE FROM Products
        WHERE Id = @id
      `);

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: "Producto no encontrado",
      });
    }

    res.status(200).json({
      message: "Producto borrado ",
    });
  } catch (err) {
    console.error(err);

    // Error de llave foránea
    if (err.number === 547) {
      return res.status(409).json({
        message: "No se pudo borrar el producto porque esta asociado a ventas",
      });
    }

    res.status(500).json({
      message: "Error al tratar de borrar el producto",
    });
  }
};
