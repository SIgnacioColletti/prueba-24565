const jwt = require("jsonwebtoken");
const config = require("../config/environment");

// Generar JWT token
exports.generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwt.secret, {
    expiresIn: config.jwt.expire,
  });
};

// Generar refresh token
exports.generateRefreshToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwt.refreshSecret, {
    expiresIn: config.jwt.refreshExpire,
  });
};

// Verificar token
exports.verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    throw new Error("Token inválido o expirado");
  }
};

// Verificar refresh token
exports.verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.refreshSecret);
  } catch (error) {
    throw new Error("Refresh token inválido o expirado");
  }
};

// Enviar token en respuesta
exports.sendTokenResponse = (user, statusCode, res) => {
  const token = exports.generateToken(user._id);
  const refreshToken = exports.generateRefreshToken(user._id);

  res.status(statusCode).json({
    success: true,
    token,
    refreshToken,
    user: user.toPublicJSON ? user.toPublicJSON() : user,
  });
};
