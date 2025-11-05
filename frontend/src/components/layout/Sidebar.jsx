import { 
  LayoutDashboard, 
  Calendar, 
  Scissors, 
  Users, 
  Settings,
  X,
  UserCog
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAppStore } from '@/store/appStore';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/utils/helpers';

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useAppStore();
  const { isAdmin } = useAuthStore();

  const menuItems = [
    {
      name: 'Dashboard',
      icon: LayoutDashboard,
      path: '/dashboard',
      roles: ['admin', 'empleado'],
    },
    {
      name: 'Turnos',
      icon: Calendar,
      path: '/turnos',
      roles: ['admin', 'empleado'],
    },
    {
      name: 'Servicios',
      icon: Scissors,
      path: '/servicios',
      roles: ['admin'],
    },
    {
      name: 'Clientes',
      icon: Users,
      path: '/clientes',
      roles: ['admin', 'empleado'],
    },
    {
      name: 'Empleados',
      icon: UserCog,
      path: '/empleados',
      roles: ['admin'],
    },
    {
      name: 'Configuración',
      icon: Settings,
      path: '/configuracion',
      roles: ['admin', 'empleado'],
    },
  ];

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen w-64 bg-white border-r border-secondary-200 transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-secondary-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <div>
              <h2 className="font-bold text-secondary-900">Turnos</h2>
              <p className="text-xs text-secondary-500">v1.0</p>
            </div>
          </div>
          
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-secondary-600" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  cn(
                    'sidebar-link',
                    isActive && 'sidebar-link-active'
                  )
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-secondary-200 bg-secondary-50">
          <div className="text-xs text-secondary-600 text-center">
            <p className="font-medium">Sistema de Turnos</p>
            <p className="mt-1">© 2024 Todos los derechos reservados</p>
          </div>
        </div>
      </aside>
    </>
  );
}
