const { body, param, query, validationResult } = require("express-validator");

// Middleware para manejar errores de validación
exports.handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Errores de validación",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

// Validaciones para registro de usuario
exports.validateRegister = [
  body("email").isEmail().withMessage("Email inválido").normalizeEmail(),
  body("password")
    .isLength({ min: 6 })
    .withMessage("La contraseña debe tener al menos 6 caracteres"),
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre es requerido")
    .isLength({ min: 2 })
    .withMessage("El nombre debe tener al menos 2 caracteres"),
  body("apellido")
    .trim()
    .notEmpty()
    .withMessage("El apellido es requerido")
    .isLength({ min: 2 })
    .withMessage("El apellido debe tener al menos 2 caracteres"),
  body("telefono")
    .trim()
    .notEmpty()
    .withMessage("El teléfono es requerido")
    .matches(/^[0-9+\-() ]+$/)
    .withMessage("Formato de teléfono inválido"),
];

// Validaciones para login
exports.validateLogin = [
  body("email").isEmail().withMessage("Email inválido").normalizeEmail(),
  body("password").notEmpty().withMessage("La contraseña es requerida"),
];

// Validaciones para crear servicio
exports.validateService = [
  body("nombre")
    .trim()
    .notEmpty()
    .withMessage("El nombre del servicio es requerido")
    .isLength({ min: 3 })
    .withMessage("El nombre debe tener al menos 3 caracteres"),
  body("precio")
    .isFloat({ min: 0 })
    .withMessage("El precio debe ser un número mayor o igual a 0"),
  body("duracion")
    .isInt({ min: 15 })
    .withMessage("La duración debe ser al menos 15 minutos"),
  body("descripcion").optional().trim(),
];

// Validaciones para crear empleado
exports.validateEmployee = [
  body("nombre").trim().notEmpty().withMessage("El nombre es requerido"),
  body("apellido").trim().notEmpty().withMessage("El apellido es requerido"),
  body("servicios")
    .optional()
    .isArray()
    .withMessage("Los servicios deben ser un array"),
];

// Validaciones para crear turno
exports.validateAppointment = [
  body("servicio")
    .notEmpty()
    .withMessage("El servicio es requerido")
    .isMongoId()
    .withMessage("ID de servicio inválido"),
  body("empleado")
    .notEmpty()
    .withMessage("El empleado es requerido")
    .isMongoId()
    .withMessage("ID de empleado inválido"),
  body("fecha")
    .notEmpty()
    .withMessage("La fecha es requerida")
    .isISO8601()
    .withMessage("Formato de fecha inválido"),
  body("hora")
    .notEmpty()
    .withMessage("La hora es requerida")
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage("Formato de hora inválido (HH:MM)"),
  body("notas").optional().trim(),
];

// Validación para cambiar estado de turno
exports.validateAppointmentStatus = [
  body("estado")
    .notEmpty()
    .withMessage("El estado es requerido")
    .isIn(["pendiente", "confirmado", "cancelado", "completado"])
    .withMessage("Estado inválido"),
];

// Validación para reagendar turno
exports.validateReschedule = [
  body("fecha")
    .notEmpty()
    .withMessage("La fecha es requerida")
    .isISO8601()
    .withMessage("Formato de fecha inválido"),
  body("hora")
    .notEmpty()
    .withMessage("La hora es requerida")
    .matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .withMessage("Formato de hora inválido (HH:MM)"),
];

// Validación de parámetros de ID
exports.validateId = [param("id").isMongoId().withMessage("ID inválido")];

// Validación para consulta de slots disponibles
exports.validateAvailableSlots = [
  query("fecha")
    .notEmpty()
    .withMessage("La fecha es requerida")
    .isISO8601()
    .withMessage("Formato de fecha inválido"),
  query("servicio")
    .notEmpty()
    .withMessage("El servicio es requerido")
    .isMongoId()
    .withMessage("ID de servicio inválido"),
  query("empleado")
    .optional()
    .isMongoId()
    .withMessage("ID de empleado inválido"),
];
