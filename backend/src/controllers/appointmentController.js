const Appointment = require("../models/Appointment");
const Service = require("../models/Service");
const Employee = require("../models/Employee");
const User = require("../models/User");
const BusinessConfig = require("../models/BusinessConfig");
const dateUtils = require("../utils/dateUtils");
const emailService = require("../services/emailService");
const whatsappService = require("../services/whatsappService");

// @desc    Crear nuevo turno
// @route   POST /api/appointments
// @access  Private
exports.createAppointment = async (req, res, next) => {
  try {
    const { servicio, empleado, fecha, hora, notas } = req.body;
    const clienteId = req.user.id;

    const service = await Service.findById(servicio);
    if (!service || !service.activo || service.eliminado) {
      return res
        .status(404)
        .json({ success: false, message: "Servicio no disponible" });
    }

    const employeeDoc = await Employee.findById(empleado);
    if (!employeeDoc || !employeeDoc.activo || employeeDoc.eliminado) {
      return res
        .status(404)
        .json({ success: false, message: "Empleado no disponible" });
    }

    if (!employeeDoc.servicios.includes(servicio)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "El empleado no ofrece este servicio",
        });
    }

    if (dateUtils.isPastDate(fecha, hora)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "No se pueden crear turnos en el pasado",
        });
    }

    const config = await BusinessConfig.findOne();
    const minHoras = config?.tiempoAnticipacionMinima || 2;

    if (!dateUtils.meetsMinimumAdvance(fecha, hora, minHoras)) {
      return res
        .status(400)
        .json({
          success: false,
          message: `Debes reservar con al menos ${minHoras} horas de anticipación`,
        });
    }

    const appointmentDate = new Date(fecha);
    const dayName = dateUtils.getDayName(appointmentDate);
    const horarioEmpleado = employeeDoc.horarios[dayName];

    if (!horarioEmpleado || !horarioEmpleado.activo) {
      return res
        .status(400)
        .json({
          success: false,
          message: `El empleado no trabaja los ${dayName}s`,
        });
    }

    const endTime = dateUtils.calculateEndTime(hora, service.duracion);
    if (hora < horarioEmpleado.inicio || endTime > horarioEmpleado.fin) {
      return res
        .status(400)
        .json({
          success: false,
          message: `El horario debe estar entre ${horarioEmpleado.inicio} y ${horarioEmpleado.fin}`,
        });
    }

    const existingAppointments = await Appointment.find({
      empleado,
      fecha: appointmentDate,
      estado: { $nin: ["cancelado"] },
    }).populate("servicio", "duracion");

    for (const apt of existingAppointments) {
      const existingEnd = dateUtils.calculateEndTime(
        apt.hora,
        apt.servicio.duracion
      );
      if (dateUtils.timesOverlap(hora, endTime, apt.hora, existingEnd)) {
        return res
          .status(400)
          .json({ success: false, message: "El horario no está disponible" });
      }
    }

    const appointment = await Appointment.create({
      cliente: clienteId,
      servicio,
      empleado,
      fecha: appointmentDate,
      hora,
      notas: notas || "",
      estado: "pendiente",
    });

    await appointment.populate([
      { path: "cliente", select: "nombre apellido email telefono" },
      { path: "servicio", select: "nombre descripcion precio duracion" },
      { path: "empleado", select: "nombre apellido" },
    ]);

    const client = await User.findById(clienteId);

    if (config?.notificaciones.emailActivo) {
      emailService
        .sendAppointmentConfirmation(appointment, client)
        .catch((err) => console.error("Error enviando email:", err));
    }

    if (
      config?.notificaciones.whatsappActivo &&
      whatsappService.isConfigured()
    ) {
      whatsappService
        .sendAppointmentConfirmation(appointment, client)
        .catch((err) => console.error("Error enviando WhatsApp:", err));
    }

    appointment.recordatorios.confirmacion = true;
    await appointment.save();

    res.status(201).json({ success: true, data: appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener todos los turnos (con filtros)
// @route   GET /api/appointments
// @access  Private
exports.getAppointments = async (req, res, next) => {
  try {
    const { fecha, estado, empleado, page = 1, limit = 10 } = req.query;
    const query = {};

    if (req.user.role === "cliente") {
      query.cliente = req.user.id;
    }

    if (fecha) {
      const searchDate = new Date(fecha);
      query.fecha = {
        $gte: new Date(searchDate.setHours(0, 0, 0, 0)),
        $lte: new Date(searchDate.setHours(23, 59, 59, 999)),
      };
    }

    if (estado) query.estado = estado;
    if (empleado) query.empleado = empleado;

    const skip = (page - 1) * limit;
    const appointments = await Appointment.find(query)
      .populate("cliente", "nombre apellido email telefono")
      .populate("servicio", "nombre descripcion precio duracion")
      .populate("empleado", "nombre apellido")
      .sort({ fecha: -1, hora: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await Appointment.countDocuments(query);

    res.status(200).json({
      success: true,
      count: appointments.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: appointments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener un turno específico
// @route   GET /api/appointments/:id
// @access  Private
exports.getAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate("cliente", "nombre apellido email telefono")
      .populate("servicio", "nombre descripcion precio duracion")
      .populate("empleado", "nombre apellido");

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Turno no encontrado" });
    }

    if (
      req.user.role === "cliente" &&
      appointment.cliente._id.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({
          success: false,
          message: "No tienes permiso para ver este turno",
        });
    }

    res.status(200).json({ success: true, data: appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Cambiar estado de turno
// @route   PATCH /api/appointments/:id/status
// @access  Private (Admin)
exports.updateAppointmentStatus = async (req, res, next) => {
  try {
    const { estado } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate("cliente")
      .populate("servicio")
      .populate("empleado");

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Turno no encontrado" });
    }

    appointment.estado = estado;
    await appointment.save();
    res.status(200).json({ success: true, data: appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Reagendar turno
// @route   PUT /api/appointments/:id/reschedule
// @access  Private
exports.rescheduleAppointment = async (req, res, next) => {
  try {
    const { fecha, hora } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate("servicio")
      .populate("empleado")
      .populate("cliente");

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Turno no encontrado" });
    }

    if (
      req.user.role === "cliente" &&
      appointment.cliente._id.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({
          success: false,
          message: "No tienes permiso para modificar este turno",
        });
    }

    if (dateUtils.isPastDate(fecha, hora)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "No se puede reagendar a una fecha pasada",
        });
    }

    const newDate = new Date(fecha);
    const dayName = dateUtils.getDayName(newDate);
    const horarioEmpleado = appointment.empleado.horarios[dayName];

    if (!horarioEmpleado || !horarioEmpleado.activo) {
      return res
        .status(400)
        .json({
          success: false,
          message: `El empleado no trabaja los ${dayName}s`,
        });
    }

    appointment.fecha = newDate;
    appointment.hora = hora;
    appointment.recordatorios = {
      confirmacion: false,
      veinticuatroHoras: false,
      unaHora: false,
    };
    await appointment.save();

    res.status(200).json({ success: true, data: appointment });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancelar turno
// @route   DELETE /api/appointments/:id
// @access  Private
exports.cancelAppointment = async (req, res, next) => {
  try {
    const { motivo } = req.body;
    const appointment = await Appointment.findById(req.params.id)
      .populate("cliente")
      .populate("servicio")
      .populate("empleado");

    if (!appointment) {
      return res
        .status(404)
        .json({ success: false, message: "Turno no encontrado" });
    }

    if (
      req.user.role === "cliente" &&
      appointment.cliente._id.toString() !== req.user.id
    ) {
      return res
        .status(403)
        .json({
          success: false,
          message: "No tienes permiso para cancelar este turno",
        });
    }

    if (!appointment.canBeCancelled()) {
      return res
        .status(400)
        .json({ success: false, message: "Este turno no se puede cancelar" });
    }

    appointment.estado = "cancelado";
    appointment.motivoCancelacion = motivo || "";
    appointment.fechaCancelacion = new Date();
    await appointment.save();

    const config = await BusinessConfig.findOne();
    if (config?.notificaciones.emailActivo) {
      emailService
        .sendAppointmentCancellation(appointment, appointment.cliente, motivo)
        .catch((err) => console.error("Error enviando email:", err));
    }

    if (
      config?.notificaciones.whatsappActivo &&
      whatsappService.isConfigured()
    ) {
      whatsappService
        .sendAppointmentCancellation(appointment, appointment.cliente, motivo)
        .catch((err) => console.error("Error enviando WhatsApp:", err));
    }

    res
      .status(200)
      .json({
        success: true,
        message: "Turno cancelado exitosamente",
        data: appointment,
      });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener horarios disponibles
// @route   GET /api/appointments/available-slots
// @access  Public
exports.getAvailableSlots = async (req, res, next) => {
  try {
    const { fecha, servicio, empleado } = req.query;

    const service = await Service.findById(servicio);
    if (!service || !service.activo) {
      return res
        .status(404)
        .json({ success: false, message: "Servicio no encontrado" });
    }

    const employeeDoc = await Employee.findById(empleado);
    if (!employeeDoc || !employeeDoc.activo) {
      return res
        .status(404)
        .json({ success: false, message: "Empleado no encontrado" });
    }

    const searchDate = new Date(fecha);
    const dayName = dateUtils.getDayName(searchDate);
    const horario = employeeDoc.horarios[dayName];

    if (!horario || !horario.activo) {
      return res
        .status(200)
        .json({
          success: true,
          data: [],
          message: `El empleado no trabaja los ${dayName}s`,
        });
    }

    const allSlots = dateUtils.generateTimeSlots(
      horario.inicio,
      horario.fin,
      service.duracion
    );

    const bookedAppointments = await Appointment.find({
      empleado,
      fecha: {
        $gte: new Date(searchDate.setHours(0, 0, 0, 0)),
        $lte: new Date(searchDate.setHours(23, 59, 59, 999)),
      },
      estado: { $nin: ["cancelado"] },
    }).populate("servicio", "duracion");

    const availableSlots = allSlots.filter((slot) => {
      const slotEnd = dateUtils.calculateEndTime(slot, service.duracion);
      const hasConflict = bookedAppointments.some((apt) => {
        const aptEnd = dateUtils.calculateEndTime(
          apt.hora,
          apt.servicio.duracion
        );
        return dateUtils.timesOverlap(slot, slotEnd, apt.hora, aptEnd);
      });
      return !hasConflict;
    });

    res.status(200).json({ success: true, data: availableSlots });
  } catch (error) {
    next(error);
  }
};
