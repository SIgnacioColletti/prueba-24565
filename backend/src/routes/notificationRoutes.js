const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");

// Todas las rutas requieren admin
router.use(protect, isAdmin);

router.post("/test-email", notificationController.testEmail);
router.post("/test-whatsapp", notificationController.testWhatsApp);
router.get("/pending-reminders", notificationController.getPendingReminders);
router.post("/run-reminders", notificationController.runReminders);

module.exports = router;
