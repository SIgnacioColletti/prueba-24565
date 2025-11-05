const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre es requerido"],
      trim: true,
    },
    apellido: {
      type: String,
      required: [true, "El apellido es requerido"],
      trim: true,
    },
    servicios: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Service",
      },
    ],
    horarios: {
      lunes: { activo: Boolean, inicio: String, fin: String },
      martes: { activo: Boolean, inicio: String, fin: String },
      miercoles: { activo: Boolean, inicio: String, fin: String },
      jueves: { activo: Boolean, inicio: String, fin: String },
      viernes: { activo: Boolean, inicio: String, fin: String },
      sabado: { activo: Boolean, inicio: String, fin: String },
      domingo: { activo: Boolean, inicio: String, fin: String },
    },
    activo: {
      type: Boolean,
      default: true,
    },
    eliminado: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual para nombre completo
employeeSchema.virtual("nombreCompleto").get(function () {
  return `${this.nombre} ${this.apellido}`;
});

// Configurar virtuals en JSON
employeeSchema.set("toJSON", { virtuals: true });
employeeSchema.set("toObject", { virtuals: true });

// Query helper para excluir eliminados
employeeSchema.query.active = function () {
  return this.where({ eliminado: false, activo: true });
};

module.exports = mongoose.model("Employee", employeeSchema);
