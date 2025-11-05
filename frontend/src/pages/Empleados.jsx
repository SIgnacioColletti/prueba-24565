import { UserCog } from 'lucide-react';
import Card from '@/components/common/Card';

export default function Empleados() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Empleados</h1>
        <p className="text-secondary-600">Gestiona tu equipo de trabajo</p>
      </div>
      
      <Card>
        <div className="text-center py-16">
          <UserCog className="w-16 h-16 mx-auto text-secondary-400 mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Página en Desarrollo
          </h3>
          <p className="text-secondary-600">
            Aquí podrás administrar empleados y sus horarios
          </p>
        </div>
      </Card>
    </div>
  );
}
