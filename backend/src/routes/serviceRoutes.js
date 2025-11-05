const express = require("express");
const router = express.Router();
const serviceController = require("../controllers/serviceController");
const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");
const {
  validateService,
  validateId,
  handleValidationErrors,
} = require("../middlewares/validators");

router.get("/", serviceController.getServices);
router.get(
  "/:id",
  validateId,
  handleValidationErrors,
  serviceController.getService
);

// Solo admin
router.use(protect, isAdmin);
router.post(
  "/",
  validateService,
  handleValidationErrors,
  serviceController.createService
);
router.put(
  "/:id",
  validateId,
  validateService,
  handleValidationErrors,
  serviceController.updateService
);
router.delete(
  "/:id",
  validateId,
  handleValidationErrors,
  serviceController.deleteService
);

module.exports = router;
