const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config/environment");

// Middleware para proteger rutas
exports.protect = async (req, res, next) => {
  try {
    let token;

    // Verificar si el token viene en el header Authorization
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No autorizado. Token no proporcionado",
      });
    }

    try {
      // Verificar token
      const decoded = jwt.verify(token, config.jwt.secret);

      // Obtener usuario del token
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Usuario no encontrado",
        });
      }

      if (!req.user.activo) {
        return res.status(401).json({
          success: false,
          message: "Usuario inactivo",
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Token inválido o expirado",
      });
    }
  } catch (error) {
    next(error);
  }
};

// Middleware opcional - no requiere token pero lo valida si existe
exports.optionalAuth = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, config.jwt.secret);
        req.user = await User.findById(decoded.id).select("-password");
      } catch (error) {
        // Token inválido, pero continuar sin usuario
        req.user = null;
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};
