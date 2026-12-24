// Lógica del formulario de productos que comparten crear y editar

const text = (maxLength) => ({ maxLength, pattern: ".*\\S.*" });
const integer = { min: 0, max: 2147483647, step: 1 };

// Datos del formulario, con las reglas de cada uno
export const fields = [
  { name: "name", type: "text", rules: text(100) },
  { name: "reference", type: "text", rules: text(50) },
  { name: "price", type: "number", rules: integer },
  { name: "weight", type: "number", rules: integer },
  { name: "category", type: "text", rules: text(100) },
  { name: "stock", type: "number", rules: integer },
  { name: "createdAt", type: "date" },
];

// Formulario vacío, con la fecha de hoy ("en-CA" da el formato AAAA-MM-DD)
export const emptyForm = () => ({
  name: "",
  reference: "",
  price: "",
  weight: "",
  category: "",
  stock: "",
  createdAt: new Date().toLocaleDateString("en-CA"),
});

// API -> formulario. La API devuelve "Name" pero recibe "name"
export const toForm = (product) => ({
  name: product.Name,
  reference: product.Reference,
  price: String(product.Price),
  weight: String(product.Weight),
  category: product.Category,
  stock: String(product.Stock),
  createdAt: product.CreatedAt.slice(0, 10),
});

// Formulario -> API
export const toProduct = (form) => ({
  name: form.name.trim(),
  reference: form.reference.trim(),
  price: Number(form.price),
  weight: Number(form.weight),
  category: form.category.trim(),
  stock: Number(form.stock),
  createdAt: form.createdAt,
});
