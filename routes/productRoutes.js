import express from "express";
import mongoose from "mongoose";
import { deleteProducts, getProducts, createProducts, updateProducts } from "../controllers/productControllers.js";

const router = express.Router();

router.get('/', getProducts);

router.post('/', createProducts);

router.put("/:id", updateProducts);


  router.delete("/api/products/:id", deleteProducts)

export default router;