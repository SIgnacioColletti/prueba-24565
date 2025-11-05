import { Scissors } from 'lucide-react';
import Card from '@/components/common/Card';

export default function Services() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Servicios</h1>
        <p className="text-secondary-600">Gestiona los servicios que ofreces</p>
      </div>
      
      <Card>
        <div className="text-center py-16">
          <Scissors className="w-16 h-16 mx-auto text-secondary-400 mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Página en Desarrollo
          </h3>
          <p className="text-secondary-600">
            Aquí podrás crear, editar y eliminar servicios
          </p>
        </div>
      </Card>
    </div>
  );
}
