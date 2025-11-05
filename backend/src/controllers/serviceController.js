const Service = require("../models/Service");

// @desc    Obtener todos los servicios activos
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res, next) => {
  try {
    const services = await Service.find().active().sort({ nombre: 1 });
    res
      .status(200)
      .json({ success: true, count: services.length, data: services });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener un servicio específico
// @route   GET /api/services/:id
// @access  Public
exports.getService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service || service.eliminado) {
      return res
        .status(404)
        .json({ success: false, message: "Servicio no encontrado" });
    }
    res.status(200).json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear nuevo servicio
// @route   POST /api/services
// @access  Private/Admin
exports.createService = async (req, res, next) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar servicio
// @route   PUT /api/services/:id
// @access  Private/Admin
exports.updateService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Servicio no encontrado" });
    }

    res.status(200).json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar servicio (soft delete)
// @route   DELETE /api/services/:id
// @access  Private/Admin
exports.deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { eliminado: true, activo: false },
      { new: true }
    );

    if (!service) {
      return res
        .status(404)
        .json({ success: false, message: "Servicio no encontrado" });
    }

    res
      .status(200)
      .json({ success: true, message: "Servicio eliminado", data: service });
  } catch (error) {
    next(error);
  }
};
