import express from "express";

import {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/addProductController.js";

import productUpload from "../middleware/productUpload.js";
import verifyToken from "../middleware/verifyToken.js";

const router = express.Router();

// ======================
// PUBLIC ROUTES
// ======================

// GET ALL PRODUCTS
router.get("/", getProducts);

// GET SINGLE PRODUCT
router.get("/:id", getSingleProduct);

// ======================
// PROTECTED ROUTES
// ======================

// ADD PRODUCT
router.post(
  "/",
  verifyToken,
  productUpload,
  addProduct
);

// UPDATE PRODUCT
router.put(
  "/:id",
  verifyToken,
  productUpload,
  updateProduct
);

// DELETE PRODUCT
router.delete(
  "/:id",
  verifyToken,
  deleteProduct
);

export default router;