const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const {
  validateRegister,
  validateLogin,
  handleValidationErrors,
} = require("../middlewares/validators");

router.post(
  "/register",
  validateRegister,
  handleValidationErrors,
  authController.register
);
router.post(
  "/login",
  validateLogin,
  handleValidationErrors,
  authController.login
);
router.post("/refresh", authController.refreshToken);
router.get("/me", protect, authController.getMe);
router.put("/profile", protect, authController.updateProfile);
router.put("/password", protect, authController.updatePassword);

module.exports = router;
