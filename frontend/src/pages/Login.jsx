import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Calendar } from 'lucide-react';
import { authAPI } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import toast from 'react-hot-toast';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    setLoading(true);

    try {
      const { data } = await authAPI.login({ email, password });
      
      if (data.success) {
        setAuth(data.data, data.data.token);
        toast.success(`¡Bienvenido ${data.data.nombre}!`);
        navigate('/dashboard');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Error al iniciar sesión';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-2xl mb-4">
              <Calendar className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-secondary-900 mb-2">
              Sistema de Turnos
            </h1>
            <p className="text-secondary-600">
              Ingresa a tu cuenta para continuar
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Correo Electrónico"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              icon={Mail}
              required
              autoFocus
            />

            <Input
              label="Contraseña"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              icon={Lock}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-secondary-600">Recordarme</span>
              </label>
              <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={loading}
              size="lg"
            >
              {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm font-medium text-blue-900 mb-2">
              🔐 Credenciales de prueba:
            </p>
            <div className="text-xs text-blue-700 space-y-1">
              <p><strong>Admin:</strong> admin@turnos.com / admin123</p>
              <p><strong>Empleado:</strong> maria@turnos.com / empleado123</p>
            </div>
          </div>

          {/* Link to Public Booking */}
          <div className="mt-6 text-center">
            <p className="text-sm text-secondary-600">
              ¿Eres cliente?{' '}
              <Link 
                to="/reservar" 
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                Reserva tu turno aquí
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Side - Image/Branding */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-primary items-center justify-center p-12">
        <div className="max-w-md text-white text-center">
          <Calendar className="w-24 h-24 mx-auto mb-8 opacity-90" />
          <h2 className="text-4xl font-bold mb-4">
            Gestiona tus turnos de manera inteligente
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Sistema completo de gestión de citas y reservas para tu negocio
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <p className="font-semibold mb-1">✅ Turnos Online</p>
              <p className="text-blue-100">24/7 disponible</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <p className="font-semibold mb-1">📧 Recordatorios</p>
              <p className="text-blue-100">Automáticos</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <p className="font-semibold mb-1">📊 Estadísticas</p>
              <p className="text-blue-100">En tiempo real</p>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <p className="font-semibold mb-1">🔒 Seguro</p>
              <p className="text-blue-100">100% protegido</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
