import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Mail, 
  Phone,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Scissors
} from 'lucide-react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { servicesAPI, appointmentsAPI, empleadosAPI } from '@/services/api';
import { formatDate, formatCurrency } from '@/utils/helpers';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import Card from '@/components/common/Card';
import Loading from '@/components/common/Loading';
import toast from 'react-hot-toast';

export default function BookingPublic() {
  const [step, setStep] = useState(1);
  const [services, setServices] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [horarios, setHorarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Form data
  const [formData, setFormData] = useState({
    servicioId: '',
    empleadoId: '',
    fecha: new Date(),
    horaInicio: '',
    cliente: {
      nombre: '',
      email: '',
      telefono: '',
      notificarPorEmail: true,
      notificarPorWhatsApp: true,
    },
    notasCliente: '',
  });

  const [selectedService, setSelectedService] = useState(null);
  const [selectedEmpleado, setSelectedEmpleado] = useState(null);

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    if (formData.servicioId) {
      fetchEmpleados();
    }
  }, [formData.servicioId]);

  useEffect(() => {
    if (formData.empleadoId && formData.fecha && formData.servicioId) {
      fetchHorariosDisponibles();
    }
  }, [formData.empleadoId, formData.fecha, formData.servicioId]);

  const fetchServices = async () => {
    try {
      const { data } = await servicesAPI.getAll({ activo: true });
      setServices(data.data);
    } catch (error) {
      toast.error('Error al cargar servicios');
    }
  };

  const fetchEmpleados = async () => {
    try {
      const { data } = await empleadosAPI.getAll();
      setEmpleados(data.data);
    } catch (error) {
      toast.error('Error al cargar empleados');
    }
  };

  const fetchHorariosDisponibles = async () => {
    try {
      setLoading(true);
      const fechaStr = formData.fecha.toISOString().split('T')[0];
      const { data } = await appointmentsAPI.getAvailableSlots(
        formData.empleadoId,
        {
          fecha: fechaStr,
          servicioId: formData.servicioId,
        }
      );
      setHorarios(data.data);
    } catch (error) {
      toast.error('Error al cargar horarios');
      setHorarios([]);
    } finally {
      setLoading(false);
    }
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setFormData({ ...formData, servicioId: service._id });
    setStep(2);
  };

  const handleEmpleadoSelect = (empleado) => {
    setSelectedEmpleado(empleado);
    setFormData({ ...formData, empleadoId: empleado._id });
    setStep(3);
  };

  const handleFechaSelect = (fecha) => {
    setFormData({ ...formData, fecha });
    setStep(4);
  };

  const handleHorarioSelect = (hora) => {
    setFormData({ ...formData, horaInicio: hora });
    setStep(5);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validaciones
    if (!formData.cliente.nombre || !formData.cliente.email || !formData.cliente.telefono) {
      toast.error('Por favor completa todos tus datos');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        clienteData: formData.cliente,
        servicioId: formData.servicioId,
        empleadoId: formData.empleadoId,
        fecha: formData.fecha.toISOString().split('T')[0],
        horaInicio: formData.horaInicio,
        notasCliente: formData.notasCliente,
      };

      await appointmentsAPI.create(payload);
      
      setStep(6); // Paso de confirmación
      toast.success('¡Turno reservado exitosamente!');
    } catch (error) {
      const message = error.response?.data?.message || 'Error al reservar turno';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const isStepComplete = (stepNumber) => {
    switch (stepNumber) {
      case 1:
        return !!formData.servicioId;
      case 2:
        return !!formData.empleadoId;
      case 3:
        return !!formData.fecha;
      case 4:
        return !!formData.horaInicio;
      case 5:
        return !!formData.cliente.nombre && !!formData.cliente.email;
      default:
        return false;
    }
  };

  const steps = [
    { number: 1, title: 'Servicio', icon: Scissors },
    { number: 2, title: 'Profesional', icon: User },
    { number: 3, title: 'Fecha', icon: CalendarIcon },
    { number: 4, title: 'Hora', icon: Clock },
    { number: 5, title: 'Datos', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <header className="bg-white border-b border-secondary-200 shadow-sm">
        <div className="container-custom py-6">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                <CalendarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-secondary-900">
                  Reserva de Turnos
                </h1>
                <p className="text-sm text-secondary-600">
                  Agenda tu cita en minutos
                </p>
              </div>
            </Link>

            <Link to="/login">
              <Button variant="outline">
                Iniciar Sesión
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Progress Steps */}
      {step < 6 && (
        <div className="bg-white border-b border-secondary-200">
          <div className="container-custom py-6">
            <div className="flex items-center justify-between">
              {steps.map((s, index) => {
                const StepIcon = s.icon;
                const isActive = step === s.number;
                const isComplete = isStepComplete(s.number);
                const isAccessible = s.number <= step;

                return (
                  <div key={s.number} className="flex items-center">
                    <button
                      onClick={() => isAccessible && setStep(s.number)}
                      disabled={!isAccessible}
                      className={`flex flex-col items-center gap-2 ${
                        isAccessible ? 'cursor-pointer' : 'cursor-not-allowed'
                      }`}
                    >
                      <div
                        className={`
                          w-12 h-12 rounded-full flex items-center justify-center transition-all
                          ${
                            isComplete
                              ? 'bg-green-500 text-white'
                              : isActive
                              ? 'bg-primary-600 text-white'
                              : 'bg-secondary-200 text-secondary-500'
                          }
                        `}
                      >
                        {isComplete ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <StepIcon className="w-6 h-6" />
                        )}
                      </div>
                      <span
                        className={`text-sm font-medium ${
                          isActive ? 'text-primary-600' : 'text-secondary-600'
                        }`}
                      >
                        {s.title}
                      </span>
                    </button>
                    
                    {index < steps.length - 1 && (
                      <div
                        className={`w-16 h-1 mx-4 ${
                          isStepComplete(s.number)
                            ? 'bg-green-500'
                            : 'bg-secondary-200'
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container-custom py-8">
        <div className="max-w-4xl mx-auto">
          {/* Step 1: Select Service */}
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                Selecciona un servicio
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.map((service) => (
                  <Card
                    key={service._id}
                    hover
                    onClick={() => handleServiceSelect(service)}
                    className="cursor-pointer"
                  >
                    <div
                      className="w-full h-32 rounded-lg mb-4"
                      style={{ backgroundColor: service.color + '20' }}
                    >
                      <div className="flex items-center justify-center h-full">
                        <Scissors
                          className="w-12 h-12"
                          style={{ color: service.color }}
                        />
                      </div>
                    </div>
                    <h3 className="font-semibold text-secondary-900 mb-2">
                      {service.nombre}
                    </h3>
                    <p className="text-sm text-secondary-600 mb-3">
                      {service.descripcion}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-secondary-500">
                        <Clock className="w-4 h-4 inline mr-1" />
                        {service.duracion} min
                      </span>
                      <span className="font-semibold text-primary-600">
                        {formatCurrency(service.precio)}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Empleado */}
          {step === 2 && (
            <div className="animate-fade-in">
              <Button
                variant="secondary"
                icon={ArrowLeft}
                onClick={() => setStep(1)}
                className="mb-6"
              >
                Volver
              </Button>
              
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                Elige tu profesional
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {empleados.map((empleado) => (
                  <Card
                    key={empleado._id}
                    hover
                    onClick={() => handleEmpleadoSelect(empleado)}
                    className="cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                        <User className="w-8 h-8 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900">
                          {empleado.nombre}
                        </h3>
                        <p className="text-sm text-secondary-600 capitalize">
                          {empleado.rol}
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Date */}
          {step === 3 && (
            <div className="animate-fade-in">
              <Button
                variant="secondary"
                icon={ArrowLeft}
                onClick={() => setStep(2)}
                className="mb-6"
              >
                Volver
              </Button>
              
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                Selecciona una fecha
              </h2>
              
              <Card className="max-w-md mx-auto">
                <Calendar
                  onChange={handleFechaSelect}
                  value={formData.fecha}
                  minDate={new Date()}
                  locale="es"
                />
              </Card>
            </div>
          )}

          {/* Step 4: Select Time */}
          {step === 4 && (
            <div className="animate-fade-in">
              <Button
                variant="secondary"
                icon={ArrowLeft}
                onClick={() => setStep(3)}
                className="mb-6"
              >
                Volver
              </Button>
              
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                Elige un horario
              </h2>

              <Card className="max-w-2xl mx-auto">
                <p className="text-secondary-600 mb-4">
                  Fecha seleccionada: <strong>{formatDate(formData.fecha)}</strong>
                </p>
                
                {loading ? (
                  <Loading />
                ) : horarios.length === 0 ? (
                  <div className="text-center py-8 text-secondary-500">
                    <Clock className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>No hay horarios disponibles para esta fecha</p>
                    <Button
                      variant="outline"
                      onClick={() => setStep(3)}
                      className="mt-4"
                    >
                      Elegir otra fecha
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                    {horarios.map((horario) => (
                      <button
                        key={horario.hora}
                        onClick={() => handleHorarioSelect(horario.hora)}
                        className="p-3 border-2 border-secondary-200 rounded-lg hover:border-primary-600 hover:bg-primary-50 transition-all font-medium text-secondary-900"
                      >
                        {horario.hora}
                      </button>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* Step 5: Client Data */}
          {step === 5 && (
            <div className="animate-fade-in">
              <Button
                variant="secondary"
                icon={ArrowLeft}
                onClick={() => setStep(4)}
                className="mb-6"
              >
                Volver
              </Button>
              
              <h2 className="text-2xl font-bold text-secondary-900 mb-6">
                Completa tus datos
              </h2>

              <Card className="max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    label="Nombre completo"
                    value={formData.cliente.nombre}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cliente: { ...formData.cliente, nombre: e.target.value },
                      })
                    }
                    required
                    icon={User}
                  />

                  <Input
                    label="Email"
                    type="email"
                    value={formData.cliente.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cliente: { ...formData.cliente, email: e.target.value },
                      })
                    }
                    required
                    icon={Mail}
                  />

                  <Input
                    label="Teléfono"
                    type="tel"
                    value={formData.cliente.telefono}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cliente: { ...formData.cliente, telefono: e.target.value },
                      })
                    }
                    required
                    icon={Phone}
                    placeholder="+54 9 11 1234-5678"
                  />

                  <div>
                    <label className="label">Notas adicionales (opcional)</label>
                    <textarea
                      className="input"
                      rows="3"
                      value={formData.notasCliente}
                      onChange={(e) =>
                        setFormData({ ...formData, notasCliente: e.target.value })
                      }
                      placeholder="Ej: Prefiero corte con tijera..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.cliente.notificarPorEmail}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            cliente: {
                              ...formData.cliente,
                              notificarPorEmail: e.target.checked,
                            },
                          })
                        }
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-secondary-700">
                        Recibir confirmación y recordatorios por email
                      </span>
                    </label>

                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.cliente.notificarPorWhatsApp}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            cliente: {
                              ...formData.cliente,
                              notificarPorWhatsApp: e.target.checked,
                            },
                          })
                        }
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-sm text-secondary-700">
                        Recibir confirmación y recordatorios por WhatsApp
                      </span>
                    </label>
                  </div>

                  {/* Resumen */}
                  <div className="bg-secondary-50 rounded-lg p-4 mt-6">
                    <h3 className="font-semibold text-secondary-900 mb-3">
                      Resumen de tu reserva
                    </h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex justify-between">
                        <span className="text-secondary-600">Servicio:</span>
                        <span className="font-medium">{selectedService?.nombre}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-secondary-600">Profesional:</span>
                        <span className="font-medium">{selectedEmpleado?.nombre}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-secondary-600">Fecha:</span>
                        <span className="font-medium">{formatDate(formData.fecha)}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-secondary-600">Hora:</span>
                        <span className="font-medium">{formData.horaInicio}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-secondary-600">Duración:</span>
                        <span className="font-medium">{selectedService?.duracion} min</span>
                      </p>
                      <hr className="my-2 border-secondary-200" />
                      <p className="flex justify-between text-base">
                        <span className="font-semibold">Precio:</span>
                        <span className="font-bold text-primary-600">
                          {formatCurrency(selectedService?.precio)}
                        </span>
                      </p>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full"
                    size="lg"
                    loading={loading}
                  >
                    Confirmar Reserva
                  </Button>
                </form>
              </Card>
            </div>
          )}

          {/* Step 6: Confirmation */}
          {step === 6 && (
            <div className="animate-fade-in text-center">
              <Card className="max-w-2xl mx-auto">
                <div className="py-8">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                    ¡Turno Confirmado!
                  </h2>
                  
                  <p className="text-lg text-secondary-600 mb-6">
                    Hemos enviado la confirmación a tu email y WhatsApp
                  </p>

                  <div className="bg-secondary-50 rounded-lg p-6 mb-6 text-left">
                    <h3 className="font-semibold text-secondary-900 mb-4">
                      Detalles de tu turno:
                    </h3>
                    <div className="space-y-3">
                      <p>
                        <strong>Servicio:</strong> {selectedService?.nombre}
                      </p>
                      <p>
                        <strong>Profesional:</strong> {selectedEmpleado?.nombre}
                      </p>
                      <p>
                        <strong>Fecha:</strong> {formatDate(formData.fecha)}
                      </p>
                      <p>
                        <strong>Hora:</strong> {formData.horaInicio}
                      </p>
                      <p>
                        <strong>Precio:</strong> {formatCurrency(selectedService?.precio)}
                      </p>
                    </div>
                  </div>

                  <div className="text-sm text-secondary-600 mb-6">
                    <p>📧 Recibirás un recordatorio 24 horas antes</p>
                    <p>⏰ Y otro recordatorio 1 hora antes de tu cita</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button
                      variant="primary"
                      onClick={() => window.location.reload()}
                    >
                      Reservar Otro Turno
                    </Button>
                    <Link to="/">
                      <Button variant="outline">
                        Volver al Inicio
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
