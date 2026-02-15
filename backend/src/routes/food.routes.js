const express = require('express');
const foodController = require("../controllers/food.controller");
const { authFoodPartnerMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// POST /api/food - CREATE (protected)
router.post('/', authFoodPartnerMiddleware, upload.single("video"), foodController.createFood);

// GET /api/food - LIST ALL (public) ✅ NO AUTH
router.get('/', foodController.getAllFoodItems);

module.exports = router;
