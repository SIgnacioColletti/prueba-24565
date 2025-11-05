// Middleware de manejo de errores global
exports.errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log para desarrollo
  if (process.env.NODE_ENV === "development") {
    console.error(err.stack);
  }

  // Error de Mongoose - CastError (ID inválido)
  if (err.name === "CastError") {
    const message = "Recurso no encontrado";
    error = { message, statusCode: 404 };
  }

  // Error de Mongoose - Duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `El ${field} ya existe`;
    error = { message, statusCode: 400 };
  }

  // Error de Mongoose - Validation error
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
    error = { message, statusCode: 400 };
  }

  // Error de JWT - Token inválido
  if (err.name === "JsonWebTokenError") {
    const message = "Token inválido";
    error = { message, statusCode: 401 };
  }

  // Error de JWT - Token expirado
  if (err.name === "TokenExpiredError") {
    const message = "Token expirado";
    error = { message, statusCode: 401 };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || "Error del servidor",
    ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
  });
};

// Middleware para rutas no encontradas
exports.notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Ruta no encontrada: ${req.originalUrl}`,
  });
};

// Middleware para validar ObjectId de MongoDB
exports.validateObjectId = (paramName = "id") => {
  return (req, res, next) => {
    const mongoose = require("mongoose");
    const id = req.params[paramName];

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ID inválido",
      });
    }

    next();
  };
};
