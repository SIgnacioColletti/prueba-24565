const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");
const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");
const {
  validateEmployee,
  validateId,
  handleValidationErrors,
} = require("../middlewares/validators");

router.get("/", employeeController.getEmployees);
router.get(
  "/:id",
  validateId,
  handleValidationErrors,
  employeeController.getEmployee
);

// Solo admin
router.use(protect, isAdmin);
router.post(
  "/",
  validateEmployee,
  handleValidationErrors,
  employeeController.createEmployee
);
router.put(
  "/:id",
  validateId,
  validateEmployee,
  handleValidationErrors,
  employeeController.updateEmployee
);
router.delete(
  "/:id",
  validateId,
  handleValidationErrors,
  employeeController.deleteEmployee
);

module.exports = router;
