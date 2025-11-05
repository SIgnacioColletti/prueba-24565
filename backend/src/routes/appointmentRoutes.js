const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointmentController");
const { protect } = require("../middlewares/authMiddleware");
const { isAdmin } = require("../middlewares/roleMiddleware");
const {
  validateAppointment,
  validateAppointmentStatus,
  validateReschedule,
  validateId,
  validateAvailableSlots,
  handleValidationErrors,
} = require("../middlewares/validators");

// Rutas públicas
router.get(
  "/available-slots",
  validateAvailableSlots,
  handleValidationErrors,
  appointmentController.getAvailableSlots
);

// Rutas protegidas
router.use(protect);

router.post(
  "/",
  validateAppointment,
  handleValidationErrors,
  appointmentController.createAppointment
);
router.get("/", appointmentController.getAppointments);
router.get(
  "/:id",
  validateId,
  handleValidationErrors,
  appointmentController.getAppointment
);
router.put(
  "/:id/reschedule",
  validateId,
  validateReschedule,
  handleValidationErrors,
  appointmentController.rescheduleAppointment
);
router.delete(
  "/:id",
  validateId,
  handleValidationErrors,
  appointmentController.cancelAppointment
);

// Solo admin
router.patch(
  "/:id/status",
  isAdmin,
  validateId,
  validateAppointmentStatus,
  handleValidationErrors,
  appointmentController.updateAppointmentStatus
);

module.exports = router;
