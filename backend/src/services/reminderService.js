const cron = require("node-cron");
const Appointment = require("../models/Appointment");
const User = require("../models/User");
const BusinessConfig = require("../models/BusinessConfig");
const emailService = require("./emailService");
const whatsappService = require("./whatsappService");

// Función para enviar recordatorios de 24 horas
const send24HourReminders = async () => {
  try {
    console.log("🔔 Ejecutando tarea: Recordatorios 24 horas");

    const config = await BusinessConfig.findOne();

    if (!config || !config.notificaciones.recordatorio24h) {
      console.log("⏭️ Recordatorios de 24h desactivados");
      return;
    }

    // Fecha de mañana
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);

    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(dayAfter.getDate() + 1);

    // Buscar turnos de mañana que no han sido recordados
    const appointments = await Appointment.find({
      fecha: { $gte: tomorrow, $lt: dayAfter },
      estado: { $in: ["pendiente", "confirmado"] },
      "recordatorios.veinticuatroHoras": false,
    })
      .populate("cliente", "nombre apellido email telefono")
      .populate("servicio", "nombre")
      .populate("empleado", "nombre apellido");

    console.log(`📧 Enviando ${appointments.length} recordatorios de 24h`);

    for (const appointment of appointments) {
      try {
        // Enviar email
        if (config.notificaciones.emailActivo) {
          await emailService.sendAppointmentReminder(
            appointment,
            appointment.cliente,
            "mañana"
          );
        }

        // Enviar WhatsApp
        if (
          config.notificaciones.whatsappActivo &&
          whatsappService.isConfigured()
        ) {
          await whatsappService.sendAppointmentReminder(
            appointment,
            appointment.cliente,
            "mañana"
          );
        }

        // Marcar como enviado
        appointment.recordatorios.veinticuatroHoras = true;
        await appointment.save();

        console.log(
          `✅ Recordatorio 24h enviado para turno ${appointment._id}`
        );
      } catch (error) {
        console.error(
          `❌ Error enviando recordatorio 24h para turno ${appointment._id}:`,
          error.message
        );
      }
    }
  } catch (error) {
    console.error("❌ Error en tarea de recordatorios 24h:", error);
  }
};

// Función para enviar recordatorios de 1 hora
const send1HourReminders = async () => {
  try {
    console.log("🔔 Ejecutando tarea: Recordatorios 1 hora");

    const config = await BusinessConfig.findOne();

    if (!config || !config.notificaciones.recordatorio1h) {
      console.log("⏭️ Recordatorios de 1h desactivados");
      return;
    }

    const now = new Date();
    const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
    const twoHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);

    // Buscar turnos en la próxima hora
    const appointments = await Appointment.find({
      estado: { $in: ["pendiente", "confirmado"] },
      "recordatorios.unaHora": false,
    })
      .populate("cliente", "nombre apellido email telefono")
      .populate("servicio", "nombre")
      .populate("empleado", "nombre apellido");

    // Filtrar por fecha y hora
    const appointmentsToRemind = appointments.filter((apt) => {
      const [hours, minutes] = apt.hora.split(":").map(Number);
      const aptDateTime = new Date(apt.fecha);
      aptDateTime.setHours(hours, minutes, 0, 0);

      return aptDateTime >= oneHourLater && aptDateTime < twoHoursLater;
    });

    console.log(
      `📧 Enviando ${appointmentsToRemind.length} recordatorios de 1h`
    );

    for (const appointment of appointmentsToRemind) {
      try {
        // Enviar email
        if (config.notificaciones.emailActivo) {
          await emailService.sendAppointmentReminder(
            appointment,
            appointment.cliente,
            "en 1 hora"
          );
        }

        // Enviar WhatsApp
        if (
          config.notificaciones.whatsappActivo &&
          whatsappService.isConfigured()
        ) {
          await whatsappService.sendAppointmentReminder(
            appointment,
            appointment.cliente,
            "en 1 hora"
          );
        }

        // Marcar como enviado
        appointment.recordatorios.unaHora = true;
        await appointment.save();

        console.log(`✅ Recordatorio 1h enviado para turno ${appointment._id}`);
      } catch (error) {
        console.error(
          `❌ Error enviando recordatorio 1h para turno ${appointment._id}:`,
          error.message
        );
      }
    }
  } catch (error) {
    console.error("❌ Error en tarea de recordatorios 1h:", error);
  }
};

// Iniciar tareas programadas
exports.startReminderJobs = () => {
  // Recordatorios de 24 horas - ejecutar diariamente a las 9:00 AM
  cron.schedule("0 9 * * *", send24HourReminders, {
    timezone: "America/Argentina/Buenos_Aires",
  });
  console.log("✅ Tarea programada: Recordatorios 24h (9:00 AM)");

  // Recordatorios de 1 hora - ejecutar cada hora
  cron.schedule("0 * * * *", send1HourReminders, {
    timezone: "America/Argentina/Buenos_Aires",
  });
  console.log("✅ Tarea programada: Recordatorios 1h (cada hora)");
};

// Función manual para testing
exports.sendTestReminders = async () => {
  await send24HourReminders();
  await send1HourReminders();
};
