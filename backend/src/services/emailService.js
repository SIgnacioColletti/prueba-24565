const nodemailer = require("nodemailer");
const config = require("../config/environment");

// Crear transporter de nodemailer
const createTransporter = () => {
  return nodemailer.createTransport({
    host: config.email.host,
    port: config.email.port,
    secure: false,
    auth: {
      user: config.email.user,
      pass: config.email.pass,
    },
  });
};

// Enviar email genérico
exports.sendEmail = async (to, subject, html) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `${config.business.name} <${config.email.user}>`,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email enviado:", info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("❌ Error enviando email:", error);
    throw new Error("Error al enviar email");
  }
};

// Plantilla de confirmación de turno
exports.sendAppointmentConfirmation = async (appointment, user) => {
  const subject = `Confirmación de turno - ${config.business.name}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Turno Confirmado</h2>
      <p>Hola ${user.nombre},</p>
      <p>Tu turno ha sido confirmado con los siguientes detalles:</p>
      
      <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Servicio:</strong> ${appointment.servicio.nombre}</p>
        <p><strong>Fecha:</strong> ${new Date(
          appointment.fecha
        ).toLocaleDateString("es-AR")}</p>
        <p><strong>Hora:</strong> ${appointment.hora}</p>
        <p><strong>Empleado:</strong> ${appointment.empleado.nombreCompleto}</p>
        ${
          appointment.notas
            ? `<p><strong>Notas:</strong> ${appointment.notas}</p>`
            : ""
        }
      </div>
      
      <p>Si necesitas cancelar o modificar tu turno, puedes hacerlo desde el siguiente enlace:</p>
      <a href="${config.frontendUrl}/turnos/${appointment._id}?token=${
    appointment.tokenCancelacion
  }" 
         style="display: inline-block; background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px 0;">
        Gestionar Turno
      </a>
      
      <p style="margin-top: 30px; color: #6B7280; font-size: 14px;">
        Recibirás recordatorios antes de tu turno.<br>
        Gracias por confiar en ${config.business.name}
      </p>
    </div>
  `;

  return await exports.sendEmail(user.email, subject, html);
};

// Plantilla de recordatorio de turno
exports.sendAppointmentReminder = async (
  appointment,
  user,
  hoursBeforetext
) => {
  const subject = `Recordatorio: Tu turno es ${hoursBeforetext}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">Recordatorio de Turno</h2>
      <p>Hola ${user.nombre},</p>
      <p>Te recordamos que tienes un turno ${hoursBeforetext}:</p>
      
      <div style="background-color: #F3F4F6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Servicio:</strong> ${appointment.servicio.nombre}</p>
        <p><strong>Fecha:</strong> ${new Date(
          appointment.fecha
        ).toLocaleDateString("es-AR")}</p>
        <p><strong>Hora:</strong> ${appointment.hora}</p>
        <p><strong>Empleado:</strong> ${appointment.empleado.nombreCompleto}</p>
      </div>
      
      <p>¡Te esperamos!</p>
      
      <p style="margin-top: 30px; color: #6B7280; font-size: 14px;">
        Si necesitas cancelar, hazlo con anticipación.<br>
        ${config.business.name}
      </p>
    </div>
  `;

  return await exports.sendEmail(user.email, subject, html);
};

// Plantilla de cancelación de turno
exports.sendAppointmentCancellation = async (appointment, user, motivo) => {
  const subject = `Turno Cancelado - ${config.business.name}`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #EF4444;">Turno Cancelado</h2>
      <p>Hola ${user.nombre},</p>
      <p>Tu turno ha sido cancelado:</p>
      
      <div style="background-color: #FEF2F2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #EF4444;">
        <p><strong>Servicio:</strong> ${appointment.servicio.nombre}</p>
        <p><strong>Fecha:</strong> ${new Date(
          appointment.fecha
        ).toLocaleDateString("es-AR")}</p>
        <p><strong>Hora:</strong> ${appointment.hora}</p>
        ${motivo ? `<p><strong>Motivo:</strong> ${motivo}</p>` : ""}
      </div>
      
      <p>Puedes agendar un nuevo turno cuando lo desees.</p>
      
      <a href="${config.frontendUrl}/reservar" 
         style="display: inline-block; background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 10px 0;">
        Agendar Nuevo Turno
      </a>
      
      <p style="margin-top: 30px; color: #6B7280; font-size: 14px;">
        ${config.business.name}
      </p>
    </div>
  `;

  return await exports.sendEmail(user.email, subject, html);
};

// Email de bienvenida
exports.sendWelcomeEmail = async (user) => {
  const subject = `¡Bienvenido a ${config.business.name}!`;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #4F46E5;">¡Bienvenido!</h2>
      <p>Hola ${user.nombre},</p>
      <p>Gracias por registrarte en ${config.business.name}.</p>
      <p>Ahora puedes:</p>
      <ul>
        <li>Agendar turnos en línea</li>
        <li>Ver tu historial de turnos</li>
        <li>Recibir recordatorios automáticos</li>
        <li>Gestionar tus reservas</li>
      </ul>
      
      <a href="${config.frontendUrl}/reservar" 
         style="display: inline-block; background-color: #4F46E5; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin: 20px 0;">
        Agendar Tu Primer Turno
      </a>
      
      <p style="margin-top: 30px; color: #6B7280; font-size: 14px;">
        Si tienes alguna pregunta, no dudes en contactarnos.<br>
        ${config.business.name}
      </p>
    </div>
  `;

  return await exports.sendEmail(user.email, subject, html);
};
