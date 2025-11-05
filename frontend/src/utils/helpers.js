import { format, parseISO, formatDistanceToNow, isToday, isTomorrow, isPast } from 'date-fns';
import { es } from 'date-fns/locale';

// ========== FORMATEO DE FECHAS ==========
export const formatDate = (date, formatStr = 'PPP') => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: es });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'PPP p', { locale: es });
};

export const formatTime = (time) => {
  if (!time) return '';
  return time;
};

export const formatDateShort = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'dd/MM/yyyy', { locale: es });
};

export const formatDateLong = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, "EEEE d 'de' MMMM 'de' yyyy", { locale: es });
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true, locale: es });
};

export const isDateToday = (date) => {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isToday(dateObj);
};

export const isDateTomorrow = (date) => {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isTomorrow(dateObj);
};

export const isDatePast = (date) => {
  if (!date) return false;
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return isPast(dateObj);
};

// ========== FORMATEO DE MONEDA ==========
export const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '$0';
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatNumber = (number) => {
  if (number === null || number === undefined) return '0';
  return new Intl.NumberFormat('es-AR').format(number);
};

// ========== FORMATEO DE TEXTO ==========
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const truncate = (str, length = 50) => {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
};

// ========== ESTADO DE TURNOS ==========
export const getEstadoBadgeColor = (estado) => {
  const colores = {
    pendiente: 'warning',
    confirmado: 'success',
    completado: 'info',
    cancelado: 'danger',
    no_asistio: 'gray',
  };
  return colores[estado] || 'gray';
};

export const getEstadoLabel = (estado) => {
  const labels = {
    pendiente: 'Pendiente',
    confirmado: 'Confirmado',
    completado: 'Completado',
    cancelado: 'Cancelado',
    no_asistio: 'No Asistió',
  };
  return labels[estado] || estado;
};

export const getEstadoIcon = (estado) => {
  const icons = {
    pendiente: '⏳',
    confirmado: '✅',
    completado: '🎉',
    cancelado: '❌',
    no_asistio: '⚠️',
  };
  return icons[estado] || '•';
};

// ========== VALIDACIONES ==========
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePhone = (phone) => {
  const regex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
  return regex.test(phone);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

// ========== DÍAS DE LA SEMANA ==========
export const getDiaSemana = (date) => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'EEEE', { locale: es });
};

export const diasSemanaArray = [
  { id: 'lunes', nombre: 'Lunes' },
  { id: 'martes', nombre: 'Martes' },
  { id: 'miercoles', nombre: 'Miércoles' },
  { id: 'jueves', nombre: 'Jueves' },
  { id: 'viernes', nombre: 'Viernes' },
  { id: 'sabado', nombre: 'Sábado' },
  { id: 'domingo', nombre: 'Domingo' },
];

// ========== HORARIOS ==========
export const generateTimeSlots = (startTime = '09:00', endTime = '20:00', interval = 30) => {
  const slots = [];
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);
  
  let currentHour = startHour;
  let currentMin = startMin;
  
  while (currentHour < endHour || (currentHour === endHour && currentMin < endMin)) {
    const timeStr = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`;
    slots.push(timeStr);
    
    currentMin += interval;
    if (currentMin >= 60) {
      currentHour += Math.floor(currentMin / 60);
      currentMin = currentMin % 60;
    }
  }
  
  return slots;
};

// ========== UTILIDADES DE CLASE CSS ==========
export const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

// ========== MANEJO DE ERRORES ==========
export const getErrorMessage = (error) => {
  if (error.response) {
    return error.response.data?.message || 'Error en el servidor';
  } else if (error.request) {
    return 'No se pudo conectar con el servidor';
  } else {
    return error.message || 'Ocurrió un error inesperado';
  }
};

// ========== COLORES POR CATEGORÍA ==========
export const getCategoriaColor = (categoria) => {
  const colores = {
    corte: '#3b82f6',
    color: '#ec4899',
    tratamiento: '#10b981',
    depilacion: '#f59e0b',
    manicura: '#ef4444',
    otro: '#6b7280',
  };
  return colores[categoria] || '#6b7280';
};

export const getCategoriaLabel = (categoria) => {
  const labels = {
    corte: 'Corte',
    color: 'Color',
    tratamiento: 'Tratamiento',
    depilacion: 'Depilación',
    manicura: 'Manicura',
    otro: 'Otro',
  };
  return labels[categoria] || categoria;
};

// ========== DESCARGA DE ARCHIVOS ==========
export const downloadFile = (data, filename, type = 'text/csv') => {
  const blob = new Blob([data], { type });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

// ========== LOCAL STORAGE ==========
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error al leer del localStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error al escribir en localStorage:', error);
    }
  },
  
  remove: (key) => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error('Error al eliminar del localStorage:', error);
    }
  },
  
  clear: () => {
    try {
      window.localStorage.clear();
    } catch (error) {
      console.error('Error al limpiar localStorage:', error);
    }
  },
};
