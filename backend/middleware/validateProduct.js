const MAX_INT = 2147483647;

const isText = (value, max) =>
  typeof value === "string" && value.trim() !== "" && value.length <= max;

const isInteger = (value) =>
  Number.isInteger(value) && value >= 0 && value <= MAX_INT;

// Fecha real con formato AAAA-MM-DD (rechaza, por ejemplo, 2026-02-31)
const isDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

// Comprueba que el :id de la ruta sea un entero válido
export const validateId = (req, res, next) => {
  const id = Number(req.params.id);

  if (!isInteger(id) || id === 0) {
    return res.status(400).json({ message: "El id debe ser un entero mayor a cero" });
  }

  next();
};

// Comprueba los datos obligatorios antes de crear o editar un producto
export const validateProduct = (req, res, next) => {
  const { name, reference, price, weight, category, stock, createdAt } =
    req.body ?? {};
  const errors = [];

  if (!isText(name, 100)) errors.push("name: obligatorio, máximo 100 caracteres");
  if (!isText(reference, 50)) errors.push("reference: obligatorio, máximo 50 caracteres");
  if (!isInteger(price)) errors.push("price: entero obligatorio, mínimo 0");
  if (!isInteger(weight)) errors.push("weight: entero obligatorio, mínimo 0");
  if (!isText(category, 100)) errors.push("category: obligatorio, máximo 100 caracteres");
  if (!isInteger(stock)) errors.push("stock: entero obligatorio, mínimo 0");
  if (!isDate(createdAt)) errors.push("createdAt: fecha obligatoria, formato AAAA-MM-DD");

  if (errors.length > 0) {
    return res.status(400).json({ message: "Datos del producto no válidos", errors });
  }

  next();
};
