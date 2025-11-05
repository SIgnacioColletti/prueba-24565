const mongoose = require("mongoose");
const crypto = require("crypto");

const appointmentSchema = new mongoose.Schema(
  {
    cliente: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "El cliente es requerido"],
    },
    servicio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: [true, "El servicio es requerido"],
    },
    empleado: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Employee",
      required: [true, "El empleado es requerido"],
    },
    fecha: {
      type: Date,
      required: [true, "La fecha es requerida"],
    },
    hora: {
      type: String,
      required: [true, "La hora es requerida"],
      match: [
        /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
        "Formato de hora inválido (HH:MM)",
      ],
    },
    estado: {
      type: String,
      enum: ["pendiente", "confirmado", "cancelado", "completado"],
      default: "pendiente",
    },
    notas: {
      type: String,
      trim: true,
      default: "",
    },
    recordatorios: {
      confirmacion: { type: Boolean, default: false },
      veinticuatroHoras: { type: Boolean, default: false },
      unaHora: { type: Boolean, default: false },
    },
    tokenCancelacion: {
      type: String,
      unique: true,
      sparse: true,
    },
    motivoCancelacion: {
      type: String,
      trim: true,
    },
    fechaCancelacion: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Índices compuestos para búsquedas frecuentes
appointmentSchema.index({ fecha: 1, estado: 1 });
appointmentSchema.index({ cliente: 1, fecha: -1 });
appointmentSchema.index({ empleado: 1, fecha: 1 });
appointmentSchema.index({ tokenCancelacion: 1 });

// Generar token antes de guardar
appointmentSchema.pre("save", function (next) {
  if (this.isNew && !this.tokenCancelacion) {
    this.tokenCancelacion = crypto.randomBytes(32).toString("hex");
  }
  next();
});

// Método para verificar si el turno ya pasó
appointmentSchema.methods.isPast = function () {
  const now = new Date();
  const appointmentDate = new Date(this.fecha);
  const [hours, minutes] = this.hora.split(":");
  appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  return appointmentDate < now;
};

// Método para verificar si se puede cancelar
appointmentSchema.methods.canBeCancelled = function () {
  return ["pendiente", "confirmado"].includes(this.estado) && !this.isPast();
};

module.exports = mongoose.model("Appointment", appointmentSchema);
