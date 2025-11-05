const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/database");
const config = require("./config/environment");
const { errorHandler, notFound } = require("./middlewares/errorHandler");
const reminderService = require("./services/reminderService");

// Conectar a la base de datos
connectDB();

// Crear app de Express
const app = express();

// Middlewares de seguridad
app.use(helmet());
app.use(cors({ origin: config.frontendUrl, credentials: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 requests por IP
  message: "Demasiadas peticiones desde esta IP, intenta de nuevo más tarde",
});
app.use("/api/", limiter);

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get("/", (req, res) => {
  res.json({
    message: "🚀 API de Sistema de Gestión de Turnos",
    version: "1.0.0",
    endpoints: {
      auth: "/api/auth",
      appointments: "/api/appointments",
      services: "/api/services",
      employees: "/api/employees",
      stats: "/api/stats",
      notifications: "/api/notifications",
      health: "/api/health",
    },
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API funcionando correctamente",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Registrar rutas de la API
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/services", require("./routes/serviceRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/stats", require("./routes/statsRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

// Iniciar servidor
const PORT = config.port;
const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════╗
║                                                        ║
║   🚀 Servidor corriendo en modo ${config.nodeEnv.padEnd(11)}         ║
║   📡 Puerto: ${PORT}                                       ║
║   🌐 URL: http://localhost:${PORT}                        ║
║   📚 Docs: http://localhost:${PORT}/api                   ║
║                                                        ║
╚════════════════════════════════════════════════════════╝
  `);

  // Iniciar tareas programadas de recordatorios
  reminderService.startReminderJobs();
  console.log("✅ Tareas programadas iniciadas\n");
});

// Manejo de promesas no controladas
process.on("unhandledRejection", (err, promise) => {
  console.log(`❌ Error: ${err.message}`);
  server.close(() => process.exit(1));
});

module.exports = app;
