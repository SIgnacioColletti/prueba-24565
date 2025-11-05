const mongoose = require("mongoose");

const businessConfigSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre del negocio es requerido"],
      trim: true,
    },
    horarios: {
      lunes: { activo: Boolean, inicio: String, fin: String },
      martes: { activo: Boolean, inicio: String, fin: String },
      miercoles: { activo: Boolean, inicio: String, fin: String },
      jueves: { activo: Boolean, inicio: String, fin: String },
      viernes: { activo: Boolean, inicio: String, fin: String },
      sabado: { activo: Boolean, inicio: String, fin: String },
      domingo: { activo: Boolean, inicio: String, fin: String },
    },
    diasLaborables: [
      {
        type: String,
        enum: [
          "lunes",
          "martes",
          "miercoles",
          "jueves",
          "viernes",
          "sabado",
          "domingo",
        ],
      },
    ],
    tiempoAnticipacionMinima: {
      type: Number,
      default: 2,
      min: [0, "El tiempo de anticipación no puede ser negativo"],
    },
    notificaciones: {
      emailActivo: { type: Boolean, default: true },
      whatsappActivo: { type: Boolean, default: false },
      recordatorio24h: { type: Boolean, default: true },
      recordatorio1h: { type: Boolean, default: true },
    },
    contacto: {
      telefono: String,
      email: String,
      direccion: String,
    },
  },
  {
    timestamps: true,
  }
);

// Solo puede haber una configuración
businessConfigSchema.index({ _id: 1 }, { unique: true });

module.exports = mongoose.model("BusinessConfig", businessConfigSchema);
