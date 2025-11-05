const twilio = require("twilio");
const config = require("../config/environment");

// Crear cliente de Twilio
const createTwilioClient = () => {
  if (!config.twilio.accountSid || !config.twilio.authToken) {
    console.warn("⚠️ Credenciales de Twilio no configuradas");
    return null;
  }

  return twilio(config.twilio.accountSid, config.twilio.authToken);
};

// Enviar mensaje de WhatsApp genérico
exports.sendWhatsApp = async (to, message) => {
  try {
    const client = createTwilioClient();

    if (!client) {
      throw new Error("Cliente de Twilio no configurado");
    }

    // Asegurar que el número tenga el formato correcto
    const formattedNumber = to.startsWith("whatsapp:") ? to : `whatsapp:${to}`;

    const result = await client.messages.create({
      body: message,
      from: config.twilio.whatsappNumber,
      to: formattedNumber,
    });

    console.log("✅ WhatsApp enviado:", result.sid);
    return { success: true, sid: result.sid };
  } catch (error) {
    console.error("❌ Error enviando WhatsApp:", error.message);
    throw new Error("Error al enviar mensaje de WhatsApp");
  }
};

// Mensaje de confirmación de turno
exports.sendAppointmentConfirmation = async (appointment, user) => {
  const message = `
¡Hola ${user.nombre}! 👋

Tu turno ha sido confirmado en ${config.business.name}:

📋 Servicio: ${appointment.servicio.nombre}
📅 Fecha: ${new Date(appointment.fecha).toLocaleDateString("es-AR")}
🕐 Hora: ${appointment.hora}
👤 Con: ${appointment.empleado.nombreCompleto}

Recibirás recordatorios antes de tu turno.

¡Te esperamos! 😊
  `.trim();

  return await exports.sendWhatsApp(user.telefono, message);
};

// Mensaje de recordatorio
exports.sendAppointmentReminder = async (
  appointment,
  user,
  hoursBeforetext
) => {
  const message = `
¡Hola ${user.nombre}! 👋

Recordatorio: Tu turno es ${hoursBeforetext}

📋 Servicio: ${appointment.servicio.nombre}
📅 Fecha: ${new Date(appointment.fecha).toLocaleDateString("es-AR")}
🕐 Hora: ${appointment.hora}
👤 Con: ${appointment.empleado.nombreCompleto}

¡No olvides tu cita! ⏰

${config.business.name}
  `.trim();

  return await exports.sendWhatsApp(user.telefono, message);
};

// Mensaje de cancelación
exports.sendAppointmentCancellation = async (appointment, user, motivo) => {
  const message = `
Hola ${user.nombre},

Tu turno ha sido cancelado:

📋 Servicio: ${appointment.servicio.nombre}
📅 Fecha: ${new Date(appointment.fecha).toLocaleDateString("es-AR")}
🕐 Hora: ${appointment.hora}
${motivo ? `\n❌ Motivo: ${motivo}` : ""}

Puedes agendar un nuevo turno cuando lo desees.

${config.business.name}
  `.trim();

  return await exports.sendWhatsApp(user.telefono, message);
};

// Verificar si Twilio está configurado
exports.isConfigured = () => {
  return !!(
    config.twilio.accountSid &&
    config.twilio.authToken &&
    config.twilio.whatsappNumber
  );
};
