const mongoose = require("mongoose");
require("dotenv").config();
const User = require("../models/User");
const Service = require("../models/Service");
const Employee = require("../models/Employee");
const BusinessConfig = require("../models/BusinessConfig");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB conectado");
  } catch (error) {
    console.error("❌ Error conectando a MongoDB:", error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Limpiar base de datos
    console.log("🗑️  Limpiando base de datos...");
    await User.deleteMany({});
    await Service.deleteMany({});
    await Employee.deleteMany({});
    await BusinessConfig.deleteMany({});

    // Crear usuario admin
    console.log("👤 Creando usuario administrador...");
    const admin = await User.create({
      email: "admin@turnos.com",
      password: "admin123",
      nombre: "Administrador",
      apellido: "Sistema",
      telefono: "+5493415551234",
      role: "admin",
    });
    console.log("✅ Admin creado: admin@turnos.com / admin123");

    // Crear clientes de prueba
    console.log("👥 Creando clientes de prueba...");
    const cliente1 = await User.create({
      email: "cliente1@email.com",
      password: "123456",
      nombre: "Juan",
      apellido: "Pérez",
      telefono: "+5493415559876",
      role: "cliente",
    });

    const cliente2 = await User.create({
      email: "cliente2@email.com",
      password: "123456",
      nombre: "María",
      apellido: "González",
      telefono: "+5493415558765",
      role: "cliente",
    });
    console.log("✅ Clientes creados");

    // Crear servicios
    console.log("💈 Creando servicios...");
    const corte = await Service.create({
      nombre: "Corte de cabello",
      descripcion: "Corte de cabello clásico o moderno",
      precio: 5000,
      duracion: 30,
      activo: true,
    });

    const barba = await Service.create({
      nombre: "Arreglo de barba",
      descripcion: "Perfilado y arreglo de barba",
      precio: 3000,
      duracion: 20,
      activo: true,
    });

    const corteBarba = await Service.create({
      nombre: "Corte + Barba",
      descripcion: "Combo de corte de cabello y arreglo de barba",
      precio: 7000,
      duracion: 45,
      activo: true,
    });

    const tinte = await Service.create({
      nombre: "Tinte",
      descripcion: "Aplicación de tinte para cabello",
      precio: 8000,
      duracion: 60,
      activo: true,
    });

    const lavado = await Service.create({
      nombre: "Lavado",
      descripcion: "Lavado de cabello con productos profesionales",
      precio: 2000,
      duracion: 15,
      activo: true,
    });
    console.log("✅ Servicios creados");

    // Crear empleados
    console.log("👨‍💼 Creando empleados...");
    const empleado1 = await Employee.create({
      nombre: "Carlos",
      apellido: "Rodríguez",
      servicios: [corte._id, barba._id, corteBarba._id],
      horarios: {
        lunes: { activo: true, inicio: "09:00", fin: "18:00" },
        martes: { activo: true, inicio: "09:00", fin: "18:00" },
        miercoles: { activo: true, inicio: "09:00", fin: "18:00" },
        jueves: { activo: true, inicio: "09:00", fin: "18:00" },
        viernes: { activo: true, inicio: "09:00", fin: "20:00" },
        sabado: { activo: true, inicio: "10:00", fin: "14:00" },
        domingo: { activo: false, inicio: "", fin: "" },
      },
      activo: true,
    });

    const empleado2 = await Employee.create({
      nombre: "Ana",
      apellido: "Martínez",
      servicios: [corte._id, tinte._id, lavado._id],
      horarios: {
        lunes: { activo: true, inicio: "10:00", fin: "19:00" },
        martes: { activo: true, inicio: "10:00", fin: "19:00" },
        miercoles: { activo: true, inicio: "10:00", fin: "19:00" },
        jueves: { activo: true, inicio: "10:00", fin: "19:00" },
        viernes: { activo: true, inicio: "10:00", fin: "19:00" },
        sabado: { activo: false, inicio: "", fin: "" },
        domingo: { activo: false, inicio: "", fin: "" },
      },
      activo: true,
    });
    console.log("✅ Empleados creados");

    // Crear configuración del negocio
    console.log("⚙️  Creando configuración del negocio...");
    await BusinessConfig.create({
      nombre: "Mi Barbería",
      horarios: {
        lunes: { activo: true, inicio: "09:00", fin: "19:00" },
        martes: { activo: true, inicio: "09:00", fin: "19:00" },
        miercoles: { activo: true, inicio: "09:00", fin: "19:00" },
        jueves: { activo: true, inicio: "09:00", fin: "19:00" },
        viernes: { activo: true, inicio: "09:00", fin: "20:00" },
        sabado: { activo: true, inicio: "10:00", fin: "14:00" },
        domingo: { activo: false, inicio: "", fin: "" },
      },
      diasLaborables: [
        "lunes",
        "martes",
        "miercoles",
        "jueves",
        "viernes",
        "sabado",
      ],
      tiempoAnticipacionMinima: 2,
      notificaciones: {
        emailActivo: true,
        whatsappActivo: false,
        recordatorio24h: true,
        recordatorio1h: true,
      },
      contacto: {
        telefono: "+5493415551234",
        email: "info@mibarberia.com",
        direccion: "Av. Principal 123, Rosario",
      },
    });
    console.log("✅ Configuración del negocio creada");

    console.log("\n╔════════════════════════════════════════════════════╗");
    console.log("║                                                    ║");
    console.log("║   ✅ Base de datos poblada exitosamente           ║");
    console.log("║                                                    ║");
    console.log("║   👤 ADMIN:                                        ║");
    console.log("║      Email: admin@turnos.com                       ║");
    console.log("║      Pass:  admin123                               ║");
    console.log("║                                                    ║");
    console.log("║   👥 CLIENTES:                                     ║");
    console.log("║      cliente1@email.com / 123456                   ║");
    console.log("║      cliente2@email.com / 123456                   ║");
    console.log("║                                                    ║");
    console.log("╚════════════════════════════════════════════════════╝\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error poblando la base de datos:", error);
    process.exit(1);
  }
};

seedData();
