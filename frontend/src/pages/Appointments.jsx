import { useState } from 'react';
import { Calendar } from 'lucide-react';
import Card from '@/components/common/Card';

export default function Appointments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-secondary-900 mb-2">Gestión de Turnos</h1>
        <p className="text-secondary-600">Administra todos los turnos del negocio</p>
      </div>
      
      <Card>
        <div className="text-center py-16">
          <Calendar className="w-16 h-16 mx-auto text-secondary-400 mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">
            Página en Desarrollo
          </h3>
          <p className="text-secondary-600">
            Esta página mostrará la lista completa de turnos con filtros y acciones
          </p>
        </div>
      </Card>
    </div>
  );
}
