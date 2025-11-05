import { XCircle } from 'lucide-react';
import Card from '@/components/common/Card';

export default function CancelAppointment() {
  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <div className="text-center py-8">
          <XCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-secondary-900 mb-4">
            Cancelar Turno
          </h2>
          <p className="text-secondary-600">
            Página para cancelar turno con token
          </p>
        </div>
      </Card>
    </div>
  );
}
