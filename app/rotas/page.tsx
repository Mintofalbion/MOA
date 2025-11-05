'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Map } from 'lucide-react';

export default function RotasPage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Map size={32} className="text-purple-500" />
              Planejamento de Rotas
            </h1>
            <p className="text-gray-600">
              Planeje suas rotas de transporte considerando risco, montarias e capacidade
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-12 text-center">
            <Map size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Em Desenvolvimento</h2>
            <p className="text-gray-600 max-w-md mx-auto">
              O módulo de planejamento de rotas estará disponível em breve. 
              Aqui você poderá planejar transportes seguros, avaliar riscos PvP e 
              escolher as melhores montarias para sua carga.
            </p>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
