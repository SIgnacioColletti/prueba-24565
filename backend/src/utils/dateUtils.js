// Obtener el nombre del día de la semana en español
exports.getDayName = (date) => {
  const days = [
    "domingo",
    "lunes",
    "martes",
    "miercoles",
    "jueves",
    "viernes",
    "sabado",
  ];
  return days[date.getDay()];
};

// Verificar si una fecha es en el pasado
exports.isPastDate = (fecha, hora) => {
  const now = new Date();
  const appointmentDate = new Date(fecha);

  if (hora) {
    const [hours, minutes] = hora.split(":");
    appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
  }

  return appointmentDate < now;
};

// Verificar si cumple con el tiempo de anticipación mínima
exports.meetsMinimumAdvance = (fecha, hora, minHoras = 2) => {
  const now = new Date();
  const appointmentDate = new Date(fecha);
  const [hours, minutes] = hora.split(":");
  appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

  const diffHours = (appointmentDate - now) / (1000 * 60 * 60);
  return diffHours >= minHoras;
};

// Generar slots de tiempo para un día
exports.generateTimeSlots = (startTime, endTime, duration) => {
  const slots = [];
  const [startHour, startMin] = startTime.split(":").map(Number);
  const [endHour, endMin] = endTime.split(":").map(Number);

  let currentTime = new Date();
  currentTime.setHours(startHour, startMin, 0, 0);

  const endDateTime = new Date();
  endDateTime.setHours(endHour, endMin, 0, 0);

  while (currentTime < endDateTime) {
    const hours = currentTime.getHours().toString().padStart(2, "0");
    const minutes = currentTime.getMinutes().toString().padStart(2, "0");
    slots.push(`${hours}:${minutes}`);

    currentTime.setMinutes(currentTime.getMinutes() + duration);
  }

  return slots;
};

// Verificar si dos rangos de tiempo se superponen
exports.timesOverlap = (start1, end1, start2, end2) => {
  const [h1, m1] = start1.split(":").map(Number);
  const [h2, m2] = end1.split(":").map(Number);
  const [h3, m3] = start2.split(":").map(Number);
  const [h4, m4] = end2.split(":").map(Number);

  const mins1Start = h1 * 60 + m1;
  const mins1End = h2 * 60 + m2;
  const mins2Start = h3 * 60 + m3;
  const mins2End = h4 * 60 + m4;

  return mins1Start < mins2End && mins2Start < mins1End;
};

// Calcular hora de finalización dado hora de inicio y duración en minutos
exports.calculateEndTime = (startTime, durationMinutes) => {
  const [hours, minutes] = startTime.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  date.setMinutes(date.getMinutes() + durationMinutes);

  const endHours = date.getHours().toString().padStart(2, "0");
  const endMinutes = date.getMinutes().toString().padStart(2, "0");

  return `${endHours}:${endMinutes}`;
};

// Formatear fecha a string legible
exports.formatDate = (date) => {
  const d = new Date(date);
  const day = d.getDate().toString().padStart(2, "0");
  const month = (d.getMonth() + 1).toString().padStart(2, "0");
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Obtener fecha y hora actual en formato ISO
exports.getCurrentDateTime = () => {
  return new Date().toISOString();
};

// Comparar si dos fechas son el mismo día
exports.isSameDay = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};
