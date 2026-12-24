import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/productsController.js";
import { createSale, getSales } from "../controllers/salesController.js";
import { login } from "../controllers/authController.js";
import { validateJWT } from "../middleware/validateJWT.js";

export const router = Router();

// Pública
router.post("/auth/login", login);

// Protegidas: todo lo que empieza por /productos exige token
router.use("/productos", validateJWT);
router.get("/productos", getProducts);
router.get("/productos/:id", getProductById);
router.post("/productos", createProduct);
router.put("/productos/:id", updateProduct);
router.delete("/productos/:id", deleteProduct);

router.use("/ventas", validateJWT);
router.get("/ventas", getSales);
router.post("/ventas", createSale);  