const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");
const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");

// Todas las rutas requieren admin
router.use(protect, isAdmin);

router.get("/dashboard", statsController.getDashboard);
router.get("/appointments", statsController.getAppointmentStats);
router.get("/services", statsController.getServiceStats);
router.get("/revenue", statsController.getRevenueStats);

module.exports = router;
