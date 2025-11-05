'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Hammer, Calculator } from 'lucide-react';

interface Material {
  name: string;
  quantity: number;
  price: number;
}

interface CraftResult {
  itemName: string;
  city: string;
  materials: Material[];
  totalCost: number;
  sellingPrice: number;
  tax: number;
  profit: number;
  profitMargin: number;
  withFocus: boolean;
}

export default function CraftPage() {
  const [selectedItem, setSelectedItem] = useState('sword');
  const [selectedCity, setSelectedCity] = useState('Thetford');
  const [withFocus, setWithFocus] = useState(false);
  const [sellingPrice, setSellingPrice] = useState(5000);
  const [result, setResult] = useState<CraftResult | null>(null);

  // Dados mockados de materiais para craft
  const craftRecipes: Record<string, Material[]> = {
    sword: [
      { name: 'Barras de Metal T4', quantity: 16, price: 150 },
      { name: 'Tábuas T4', quantity: 8, price: 120 },
    ],
    axe: [
      { name: 'Barras de Metal T4', quantity: 20, price: 150 },
      { name: 'Tábuas T4', quantity: 12, price: 120 },
    ],
    staff: [
      { name: 'Tábuas T4', quantity: 16, price: 120 },
      { name: 'Tecido T4', quantity: 8, price: 100 },
    ],
    armor: [
      { name: 'Barras de Metal T4', quantity: 16, price: 150 },
      { name: 'Couro T4', quantity: 8, price: 110 },
    ],
  };

  const calculateCraft = () => {
    const materials = craftRecipes[selectedItem];
    const totalCost = materials.reduce((sum, mat) => {
      const cost = mat.quantity * mat.price;
      return sum + (withFocus ? cost * 0.85 : cost); // 15% de economia com foco
    }, 0);

    const tax = sellingPrice * 0.065; // 6.5% de taxa
    const profit = sellingPrice - totalCost - tax;
    const profitMargin = (profit / totalCost) * 100;

    setResult({
      itemName: selectedItem,
      city: selectedCity,
      materials,
      totalCost,
      sellingPrice,
      tax,
      profit,
      profitMargin,
      withFocus,
    });
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Hammer size={32} />
              Calculadora de Craft
            </h1>
            <p className="text-gray-600">
              Calcule o lucro de fabricação de itens considerando materiais, foco e taxas
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Configuração do Craft</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Item para Craftar
                </label>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="sword">Espada de Uma Mão T4</option>
                  <option value="axe">Machado de Duas Mãos T4</option>
                  <option value="staff">Cajado Arcano T4</option>
                  <option value="armor">Armadura de Placas T4</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cidade
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="Thetford">Thetford</option>
                  <option value="Bridgewatch">Bridgewatch</option>
                  <option value="Lymhurst">Lymhurst</option>
                  <option value="Martlock">Martlock</option>
                  <option value="Fort Sterling">Fort Sterling</option>
                  <option value="Caerleon">Caerleon</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preço de Venda Esperado
                </label>
                <input
                  type="number"
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="5000"
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={withFocus}
                    onChange={(e) => setWithFocus(e.target.checked)}
                    className="w-5 h-5 text-yellow-500 rounded focus:ring-yellow-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Usar Foco (15% economia)
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={calculateCraft}
              className="mt-6 px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-2"
            >
              <Calculator size={20} />
              Calcular Lucro
            </button>
          </div>

          {/* Resultados */}
          {result && (
            <div className="space-y-6">
              {/* Materiais */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Materiais Necessários {result.withFocus && <span className="text-yellow-600">(com Foco)</span>}
                </h3>
                <div className="space-y-3">
                  {result.materials.map((mat, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-800">{mat.name}</p>
                        <p className="text-sm text-gray-600">Quantidade: {mat.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">
                          {(mat.quantity * mat.price * (result.withFocus ? 0.85 : 1)).toLocaleString()} 🪙
                        </p>
                        <p className="text-xs text-gray-500">
                          {mat.price.toLocaleString()} cada
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Resumo Financeiro */}
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Resumo Financeiro</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Custo Total dos Materiais:</span>
                    <span className="font-bold text-gray-900">{result.totalCost.toLocaleString()} 🪙</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Preço de Venda:</span>
                    <span className="font-bold text-gray-900">{result.sellingPrice.toLocaleString()} 🪙</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-gray-700">Taxa do Mercado (6.5%):</span>
                    <span className="font-bold text-red-600">-{result.tax.toLocaleString()} 🪙</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 bg-gray-50 p-4 rounded-lg">
                    <span className="text-lg font-bold text-gray-800">Lucro Líquido:</span>
                    <div className="text-right">
                      <p className={`text-2xl font-bold ${result.profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {result.profit > 0 ? '+' : ''}{result.profit.toLocaleString()} 🪙
                      </p>
                      <p className={`text-sm ${result.profitMargin > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {result.profitMargin.toFixed(1)}% de margem
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
