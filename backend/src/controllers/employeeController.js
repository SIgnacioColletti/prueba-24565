const Employee = require("../models/Employee");

// @desc    Obtener todos los empleados activos
// @route   GET /api/employees
// @access  Public
exports.getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find()
      .active()
      .populate("servicios", "nombre precio duracion")
      .sort({ nombre: 1 });
    res
      .status(200)
      .json({ success: true, count: employees.length, data: employees });
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener un empleado específico
// @route   GET /api/employees/:id
// @access  Public
exports.getEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id).populate(
      "servicios",
      "nombre precio duracion"
    );
    if (!employee || employee.eliminado) {
      return res
        .status(404)
        .json({ success: false, message: "Empleado no encontrado" });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    next(error);
  }
};

// @desc    Crear nuevo empleado
// @route   POST /api/employees
// @access  Private/Admin
exports.createEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.create(req.body);
    await employee.populate("servicios", "nombre precio duracion");
    res.status(201).json({ success: true, data: employee });
  } catch (error) {
    next(error);
  }
};

// @desc    Actualizar empleado
// @route   PUT /api/employees/:id
// @access  Private/Admin
exports.updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("servicios", "nombre precio duracion");

    if (!employee) {
      return res
        .status(404)
        .json({ success: false, message: "Empleado no encontrado" });
    }

    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    next(error);
  }
};

// @desc    Eliminar empleado (soft delete)
// @route   DELETE /api/employees/:id
// @access  Private/Admin
exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { eliminado: true, activo: false },
      { new: true }
    );

    if (!employee) {
      return res
        .status(404)
        .json({ success: false, message: "Empleado no encontrado" });
    }

    res
      .status(200)
      .json({ success: true, message: "Empleado eliminado", data: employee });
  } catch (error) {
    next(error);
  }
};
