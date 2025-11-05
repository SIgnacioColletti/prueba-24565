// Middleware para verificar roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "No autorizado",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `El rol ${req.user.role} no tiene permiso para acceder a este recurso`,
      });
    }

    next();
  };
};

// Middleware para verificar si es admin
exports.isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "No autorizado",
    });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "Acceso denegado. Se requieren privilegios de administrador",
    });
  }

  next();
};

// Middleware para verificar si es el mismo usuario o admin
exports.isOwnerOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "No autorizado",
    });
  }

  const userId = req.params.userId || req.params.id;

  if (req.user.role === "admin" || req.user._id.toString() === userId) {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "No tienes permiso para acceder a este recurso",
  });
};
