const Appointment = require("../models/Appointment");
const Service = require("../models/Service");
const User = require("../models/User");

// @desc    Dashboard con estadísticas generales
// @route   GET /api/stats/dashboard
// @access  Private/Admin
exports.getDashboard = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());

    // Turnos de hoy
    const turnosHoy = await Appointment.countDocuments({
      fecha: {
        $gte: today,
        $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      },
      estado: { $nin: ["cancelado"] },
    });

    // Turnos de esta semana
    const turnosSemana = await Appointment.countDocuments({
      fecha: { $gte: startOfWeek },
      estado: { $nin: ["cancelado"] },
    });

    // Turnos del mes
    const turnosMes = await Appointment.countDocuments({
      fecha: { $gte: startOfMonth },
      estado: { $nin: ["cancelado"] },
    });

    // Turnos pendientes
    const turnosPendientes = await Appointment.countDocuments({
      fecha: { $gte: today },
      estado: "pendiente",
    });

    // Clientes registrados
    const totalClientes = await User.countDocuments({
      role: "cliente",
      activo: true,
    });

    // Ingresos del mes (estimado)
    const turnosMesCompletos = await Appointment.find({
      fecha: { $gte: startOfMonth },
      estado: { $in: ["completado", "confirmado"] },
    }).populate("servicio", "precio");

    const ingresosMes = turnosMesCompletos.reduce(
      (sum, apt) => sum + (apt.servicio?.precio || 0),
      0
    );

    res.status(200).json({
      success: true,
      data: {
        turnosHoy,
        turnosSemana,
        turnosMes,
        turnosPendientes,
        totalClientes,
        ingresosMes,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Estadísticas de turnos
// @route   GET /api/stats/appointments
// @access  Private/Admin
exports.getAppointmentStats = async (req, res, next) => {
  try {
    const { desde, hasta } = req.query;
    const query = {};

    if (desde && hasta) {
      query.fecha = { $gte: new Date(desde), $lte: new Date(hasta) };
    }

    // Turnos por estado
    const porEstado = await Appointment.aggregate([
      { $match: query },
      { $group: { _id: "$estado", count: { $sum: 1 } } },
    ]);

    // Turnos por día de la semana
    const porDia = await Appointment.aggregate([
      { $match: query },
      {
        $project: {
          diaSemana: { $dayOfWeek: "$fecha" },
        },
      },
      { $group: { _id: "$diaSemana", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    const diasNombres = [
      "Domingo",
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado",
    ];
    const turnosPorDia = porDia.map((d) => ({
      dia: diasNombres[d._id - 1],
      count: d.count,
    }));

    res.status(200).json({
      success: true,
      data: {
        porEstado,
        porDia: turnosPorDia,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Servicios más solicitados
// @route   GET /api/stats/services
// @access  Private/Admin
exports.getServiceStats = async (req, res, next) => {
  try {
    const serviciosMasSolicitados = await Appointment.aggregate([
      { $match: { estado: { $nin: ["cancelado"] } } },
      { $group: { _id: "$servicio", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "services",
          localField: "_id",
          foreignField: "_id",
          as: "servicio",
        },
      },
      { $unwind: "$servicio" },
      {
        $project: {
          nombre: "$servicio.nombre",
          count: 1,
          precio: "$servicio.precio",
        },
      },
    ]);

    res.status(200).json({
      success: true,
      data: serviciosMasSolicitados,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Ingresos estimados
// @route   GET /api/stats/revenue
// @access  Private/Admin
exports.getRevenueStats = async (req, res, next) => {
  try {
    const { desde, hasta } = req.query;
    const query = { estado: { $in: ["completado", "confirmado"] } };

    if (desde && hasta) {
      query.fecha = { $gte: new Date(desde), $lte: new Date(hasta) };
    }

    const ingresos = await Appointment.aggregate([
      { $match: query },
      {
        $lookup: {
          from: "services",
          localField: "servicio",
          foreignField: "_id",
          as: "servicio",
        },
      },
      { $unwind: "$servicio" },
      {
        $group: {
          _id: {
            year: { $year: "$fecha" },
            month: { $month: "$fecha" },
          },
          total: { $sum: "$servicio.precio" },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: ingresos,
    });
  } catch (error) {
    next(error);
  }
};
