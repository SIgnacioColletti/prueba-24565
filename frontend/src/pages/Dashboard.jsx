import { useEffect, useState } from 'react';
import { 
  Calendar, 
  Users, 
  DollarSign, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { dashboardAPI } from '@/services/api';
import { formatCurrency, formatNumber } from '@/utils/helpers';
import Card from '@/components/common/Card';
import Loading from '@/components/common/Loading';
import Badge from '@/components/common/Badge';
import toast from 'react-hot-toast';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [turnosDiarios, setTurnosDiarios] = useState([]);
  const [serviciosPopulares, setServiciosPopulares] = useState([]);
  const [proximosTurnos, setProximosTurnos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      const [statsRes, turnosRes, serviciosRes, proximosRes] = await Promise.all([
        dashboardAPI.getStats(),
        dashboardAPI.getTurnosDiarios({ dias: 7 }),
        dashboardAPI.getServiciosPopulares(),
        dashboardAPI.getProximosTurnos({ limite: 5 }),
      ]);

      setStats(statsRes.data.data);
      setTurnosDiarios(turnosRes.data.data);
      setServiciosPopulares(serviciosRes.data.data);
      setProximosTurnos(proximosRes.data.data);
    } catch (error) {
      toast.error('Error al cargar el dashboard');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  const statCards = [
    {
      title: 'Turnos Hoy',
      value: stats?.hoy?.total || 0,
      icon: Calendar,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      trend: '+12%',
    },
    {
      title: 'Confirmados',
      value: stats?.hoy?.confirmados || 0,
      icon: CheckCircle,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Pendientes',
      value: stats?.hoy?.pendientes || 0,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
    },
    {
      title: 'Ingresos del Mes',
      value: formatCurrency(stats?.mes?.ingresos || 0),
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      trend: '+8%',
    },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">
          Dashboard
        </h1>
        <p className="text-secondary-600">
          Resumen de tu negocio en tiempo real
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-secondary-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-secondary-900">
                    {stat.value}
                  </p>
                  {stat.trend && (
                    <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      {stat.trend}
                    </p>
                  )}
                </div>
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Turnos Diarios */}
        <Card>
          <Card.Header>
            <Card.Title>Turnos de la Semana</Card.Title>
          </Card.Header>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={turnosDiarios}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="_id" 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
              />
              <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Total"
              />
              <Line 
                type="monotone" 
                dataKey="confirmados" 
                stroke="#10b981" 
                strokeWidth={2}
                name="Confirmados"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Servicios Populares */}
        <Card>
          <Card.Header>
            <Card.Title>Servicios Más Solicitados</Card.Title>
          </Card.Header>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviciosPopulares}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ nombre, cantidad }) => `${nombre}: ${cantidad}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="cantidad"
              >
                {serviciosPopulares.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Próximos Turnos */}
      <Card>
        <Card.Header>
          <Card.Title>Próximos Turnos</Card.Title>
        </Card.Header>
        
        {proximosTurnos.length === 0 ? (
          <div className="text-center py-8 text-secondary-500">
            <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay turnos próximos</p>
          </div>
        ) : (
          <div className="space-y-3">
            {proximosTurnos.map((turno) => (
              <div
                key={turno._id}
                className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center w-14 h-14 bg-white rounded-lg border border-secondary-200">
                    <span className="text-xs text-secondary-600">
                      {new Date(turno.fecha).toLocaleDateString('es-AR', { weekday: 'short' })}
                    </span>
                    <span className="text-lg font-bold text-secondary-900">
                      {new Date(turno.fecha).getDate()}
                    </span>
                  </div>
                  
                  <div>
                    <p className="font-medium text-secondary-900">
                      {turno.cliente?.nombre}
                    </p>
                    <p className="text-sm text-secondary-600">
                      {turno.servicio?.nombre} • {turno.horaInicio}
                    </p>
                    <p className="text-xs text-secondary-500">
                      con {turno.empleado?.nombre}
                    </p>
                  </div>
                </div>
                
                <Badge variant={
                  turno.estado === 'confirmado' ? 'success' :
                  turno.estado === 'pendiente' ? 'warning' :
                  'gray'
                }>
                  {turno.estado}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <Users className="w-10 h-10 mx-auto text-blue-600 mb-3" />
            <p className="text-2xl font-bold text-secondary-900">
              {formatNumber(stats?.general?.clientes || 0)}
            </p>
            <p className="text-sm text-secondary-600 mt-1">
              Total de Clientes
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <CheckCircle className="w-10 h-10 mx-auto text-green-600 mb-3" />
            <p className="text-2xl font-bold text-secondary-900">
              {stats?.hoy?.ocupacion || 0}%
            </p>
            <p className="text-sm text-secondary-600 mt-1">
              Ocupación del Día
            </p>
          </div>
        </Card>

        <Card>
          <div className="text-center">
            <XCircle className="w-10 h-10 mx-auto text-red-600 mb-3" />
            <p className="text-2xl font-bold text-secondary-900">
              {formatNumber(stats?.mes?.cancelaciones || 0)}
            </p>
            <p className="text-sm text-secondary-600 mt-1">
              Cancelaciones del Mes
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
