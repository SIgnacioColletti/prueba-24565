const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, "El nombre del servicio es requerido"],
      trim: true,
    },
    descripcion: {
      type: String,
      trim: true,
      default: "",
    },
    precio: {
      type: Number,
      required: [true, "El precio es requerido"],
      min: [0, "El precio no puede ser negativo"],
    },
    duracion: {
      type: Number,
      required: [true, "La duración es requerida"],
      min: [15, "La duración mínima es 15 minutos"],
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

// Índice para búsquedas
serviceSchema.index({ nombre: 1, activo: 1 });

// Query helper para excluir eliminados
serviceSchema.query.active = function () {
  return this.where({ eliminado: false, activo: true });
};

module.exports = mongoose.model("Service", serviceSchema);
