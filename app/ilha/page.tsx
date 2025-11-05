'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Sprout, Plus } from 'lucide-react';

interface IslandItem {
  id: string;
  type: 'plant' | 'herb' | 'animal' | 'caged' | 'worker';
  name: string;
  useFocus: boolean;
  quantity: number;
  cycleReturn: number;
  marketValue: number;
  profit: number;
}

export default function IlhaPage() {
  const [items, setItems] = useState<IslandItem[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const addNewItem = () => {
    const newItem: IslandItem = {
      id: Date.now().toString(),
      type: 'plant',
      name: 'Cenoura',
      useFocus: true,
      quantity: 9,
      cycleReturn: 150,
      marketValue: 100,
      profit: 0,
    };
    setItems([...items, newItem]);
    setShowAddForm(false);
  };

  const calculateProfit = (item: IslandItem) => {
    const totalReturn = item.quantity * item.cycleReturn * (item.useFocus ? 1.15 : 1);
    return totalReturn * item.marketValue;
  };

  const totalProfit = items.reduce((sum, item) => sum + calculateProfit(item), 0);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Sprout size={32} className="text-green-500" />
              Gestão da Ilha
            </h1>
            <p className="text-gray-600">
              Gerencie plantações, animais e trabalhadores para maximizar seus lucros
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-600 mb-2">Total de Itens</h3>
              <p className="text-3xl font-bold text-gray-800">{items.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-600 mb-2">Lucro Estimado/Ciclo</h3>
              <p className="text-3xl font-bold text-green-600">
                {totalProfit.toLocaleString()} 🪙
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-sm text-gray-600 mb-2">Com Foco</h3>
              <p className="text-3xl font-bold text-yellow-600">
                {items.filter(i => i.useFocus).length}
              </p>
            </div>
          </div>

          {/* Add Button */}
          <div className="mb-6">
            <button
              onClick={() => setShowAddForm(true)}
              className="px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-2"
            >
              <Plus size={20} />
              Adicionar Produção
            </button>
          </div>

          {/* Items List */}
          {items.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Sprout size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600">Nenhuma produção cadastrada ainda.</p>
              <p className="text-sm text-gray-500 mt-2">
                Clique em "Adicionar Produção" para começar a gerenciar sua ilha.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Tipo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Item
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Quantidade
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Foco
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Retorno/Ciclo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Lucro Estimado
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {items.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {item.type === 'plant' ? '🌾 Planta' :
                           item.type === 'herb' ? '🌿 Erva' :
                           item.type === 'animal' ? '🐄 Animal' :
                           item.type === 'caged' ? '🐯 Enjaulado' : '👷 Trabalhador'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">{item.name}</td>
                      <td className="px-6 py-4 text-gray-900">{item.quantity}</td>
                      <td className="px-6 py-4">
                        {item.useFocus ? (
                          <span className="text-yellow-600 font-medium">✓ Sim</span>
                        ) : (
                          <span className="text-gray-400">- Não</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-900">{item.cycleReturn}</td>
                      <td className="px-6 py-4 font-bold text-green-600">
                        +{calculateProfit(item).toLocaleString()} 🪙
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Mock Add Form */}
          {showAddForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 max-w-md w-full">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Adicionar Produção</h3>
                <p className="text-gray-600 mb-4">
                  Funcionalidade em desenvolvimento. Clique em "Adicionar" para adicionar um item de exemplo.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={addNewItem}
                    className="flex-1 px-4 py-2 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400"
                  >
                    Adicionar
                  </button>
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
