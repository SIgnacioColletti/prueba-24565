const emailService = require("../services/emailService");
const whatsappService = require("../services/whatsappService");
const reminderService = require("../services/reminderService");
const Appointment = require("../models/Appointment");

// @desc    Probar envío de email
// @route   POST /api/notifications/test-email
// @access  Private/Admin
exports.testEmail = async (req, res, next) => {
  try {
    const { to, subject, message } = req.body;

    if (!to || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Se requieren los campos: to, subject, message",
      });
    }

    const html = `
      <div style="font-family: Arial, sans-serif;">
        <h2>Email de Prueba</h2>
        <p>${message}</p>
      </div>
    `;

    const result = await emailService.sendEmail(to, subject, html);

    res.status(200).json({
      success: true,
      message: "Email enviado exitosamente",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Probar envío de WhatsApp
// @route   POST /api/notifications/test-whatsapp
// @access  Private/Admin
exports.testWhatsApp = async (req, res, next) => {
  try {
    const { to, message } = req.body;

    if (!to || !message) {
      return res.status(400).json({
        success: false,
        message: "Se requieren los campos: to, message",
      });
    }

    if (!whatsappService.isConfigured()) {
      return res.status(400).json({
        success: false,
        message:
          "WhatsApp no está configurado. Verifica las credenciales de Twilio",
      });
    }

    const result = await whatsappService.sendWhatsApp(to, message);

    res.status(200).json({
      success: true,
      message: "WhatsApp enviado exitosamente",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Ver recordatorios pendientes
// @route   GET /api/notifications/pending-reminders
// @access  Private/Admin
exports.getPendingReminders = async (req, res, next) => {
  try {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(dayAfter.getDate() + 1);

    // Turnos de mañana sin recordatorio de 24h
    const reminders24h = await Appointment.find({
      fecha: { $gte: tomorrow, $lt: dayAfter },
      estado: { $in: ["pendiente", "confirmado"] },
      "recordatorios.veinticuatroHoras": false,
    })
      .populate("cliente", "nombre apellido email")
      .populate("servicio", "nombre")
      .populate("empleado", "nombre apellido")
      .select("fecha hora cliente servicio empleado");

    // Turnos próxima hora sin recordatorio de 1h
    const now = new Date();
    const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
    const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);

    const allAppointments = await Appointment.find({
      estado: { $in: ["pendiente", "confirmado"] },
      "recordatorios.unaHora": false,
    })
      .populate("cliente", "nombre apellido email")
      .populate("servicio", "nombre")
      .populate("empleado", "nombre apellido")
      .select("fecha hora cliente servicio empleado");

    const reminders1h = allAppointments.filter((apt) => {
      const [hours, minutes] = apt.hora.split(":").map(Number);
      const aptDateTime = new Date(apt.fecha);
      aptDateTime.setHours(hours, minutes, 0, 0);
      return aptDateTime >= oneHourLater && aptDateTime < twoHoursLater;
    });

    res.status(200).json({
      success: true,
      data: {
        recordatorios24h: {
          count: reminders24h.length,
          turnos: reminders24h,
        },
        recordatorios1h: {
          count: reminders1h.length,
          turnos: reminders1h,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Ejecutar recordatorios manualmente (para testing)
// @route   POST /api/notifications/run-reminders
// @access  Private/Admin
exports.runReminders = async (req, res, next) => {
  try {
    await reminderService.sendTestReminders();

    res.status(200).json({
      success: true,
      message: "Recordatorios ejecutados. Revisa los logs del servidor.",
    });
  } catch (error) {
    next(error);
  }
};
