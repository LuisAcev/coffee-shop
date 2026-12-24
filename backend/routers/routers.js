import { Router } from "express";
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from "../controllers/productsController.js";

// import { jwtValidationAssets } from "../middleware/jwt-validation.js";

export const router = Router();

//router.get("/",jwtValidationAssets,assetsController)
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);  