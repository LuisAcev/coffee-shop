import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/productsController.js";

// import { jwtValidationAssets } from "../middleware/jwt-validation.js";

export const router = Router();

//router.get("/",jwtValidationAssets,assetsController)
router.get("/productos", getProducts);
router.get("/productos/:id", getProductById);
router.post("/productos", createProduct);
router.put("/productos/:id", updateProduct);
router.delete("/productos/:id", deleteProduct);  