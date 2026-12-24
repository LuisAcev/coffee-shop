import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/productsController.js";
import { createSale, getSales } from "../controllers/salesController.js";
import { login } from "../controllers/authController.js";
import { validateJWT } from "../middleware/validateJWT.js";
import { validateId, validateProduct } from "../middleware/validateProduct.js";

export const router = Router();

// Pública
router.post("/auth/login", login);

// Protegidas: todo lo que empieza por /productos exige token
router.use("/productos", validateJWT);
router.get("/productos", getProducts);
router.get("/productos/:id", validateId, getProductById);
router.post("/productos", validateProduct, createProduct);
router.put("/productos/:id", validateId, validateProduct, updateProduct);
router.delete("/productos/:id", validateId, deleteProduct);

router.use("/ventas", validateJWT);
router.get("/ventas", getSales);
router.post("/ventas", createSale);  