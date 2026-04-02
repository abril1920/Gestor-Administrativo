const express = require("express");
const router = express.Router();
const ProductController = require("../controllers/product.controller");

router.get("/getall",  ProductController.getall);
router.post("/register",ProductController.create);
router.put("/:id",      ProductController.update);
router.delete("/:id",   ProductController.remove);

module.exports = router;