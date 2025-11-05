const User = require("../models/User");
const tokenUtils = require("../utils/tokenUtils");
const emailService = require("../services/emailService");

// @desc    Registro de usuario
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  try {
    const { email, password, nombre, apellido, telefono } = req.body;

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "El email ya está registrado",
      });
    }

    // Crear usuario
    const user = await User.create({
      email,
      password,
      nombre,
      apellido,
      telefono,
      role: "cliente",
    });

    // Enviar email de bienvenida (sin esperar)
    emailService
      .sendWelcomeEmail(user)
      .catch((err) =>
        console.error("Error enviando email de bienvenida:", err)
      );

    // Enviar token de respuesta
    tokenUtils.sendTokenResponse(user, 201, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Login de usuario
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validar email y password
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Por favor proporciona email y contraseña",
      });
    }

    // Buscar usuario con password
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas",
      });
    }

    // Verificar password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Credenciales inválidas",
      });
    }

    // Verificar si el usuario está activo
    if (!user.activo) {
      return res.status(401).json({
        success: false,
        message: "Usuario inactivo. Contacta al administrador",
      });
    }

    // Enviar token de respuesta
    tokenUtils.sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// @desc    Obtener usuario actual
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      data: user.toPublicJSON(),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Refresh token
// @route   POST /api/auth/refresh
// @access  Public
exports.refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: "Refresh token no proporcionado",
      });
    }

    // Verificar refresh token
    const decoded = tokenUtils.verifyRefreshToken(refreshToken);

    // Buscar usuario
    const user = await User.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Usuario no encontrado",
      });
    }

    if (!user.activo) {
      return res.status(401).json({
        success: false,
        message: "Usuario inactivo",
      });
    }

    // Generar nuevo token
    const newToken = tokenUtils.generateToken(user._id);
    const newRefreshToken = tokenUtils.generateRefreshToken(user._id);

    res.status(200).json({
      success: true,
      token: newToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Refresh token inválido o expirado",
    });
  }
};

// @desc    Actualizar perfil de usuario
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { nombre, apellido, telefono } = req.body;

    const fieldsToUpdate = {};
    if (nombre) fieldsToUpdate.nombre = nombre;
    if (apellido) fieldsToUpdate.apellido = apellido;
    if (telefono) fieldsToUpdate.telefono = telefono;

    const user = await User.findByIdAndUpdate(req.user.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: user.toPublicJSON(),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cambiar contraseña
// @route   PUT /api/auth/password
// @access  Private
exports.updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Proporciona contraseña actual y nueva",
      });
    }

    // Obtener usuario con password
    const user = await User.findById(req.user.id).select("+password");

    // Verificar contraseña actual
    const isMatch = await user.comparePassword(currentPassword);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Contraseña actual incorrecta",
      });
    }

    // Actualizar contraseña
    user.password = newPassword;
    await user.save();

    tokenUtils.sendTokenResponse(user, 200, res);
  } catch (error) {
    next(error);
  }
};
