const express = require("express");
const { getProducts, addProduct } = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");
const { validateProduct } = require("../validators/productValidator");

const router = express.Router();

router.get("/", getProducts);
router.post("/", protect, validateProduct, addProduct);

module.exports = router;
