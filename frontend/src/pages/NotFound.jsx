import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '@/components/common/Button';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-secondary-50 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
        <h2 className="text-3xl font-bold text-secondary-900 mb-4">
          Página no encontrada
        </h2>
        <p className="text-secondary-600 mb-8">
          La página que buscas no existe o fue movida
        </p>
        <Link to="/">
          <Button variant="primary" icon={Home}>
            Volver al Inicio
          </Button>
        </Link>
      </div>
    </div>
  );
}
