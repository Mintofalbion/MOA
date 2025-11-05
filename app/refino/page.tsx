'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Recycle, TrendingUp } from 'lucide-react';

interface RefineResult {
  resource: string;
  city: string;
  rawCost: number;
  refinedValue: number;
  taxRate: number;
  tax: number;
  profit: number;
  profitMargin: number;
  withFocus: boolean;
  returnRate: number;
}

export default function RefinoPage() {
  const [selectedResource, setSelectedResource] = useState('wood');
  const [selectedCity, setSelectedCity] = useState('Thetford');
  const [withFocus, setWithFocus] = useState(false);
  const [quantity, setQuantity] = useState(100);
  const [results, setResults] = useState<RefineResult[]>([]);

  // Dados mockados de refino
  const refineData: Record<string, { raw: number; refined: number; returnRate: number }> = {
    wood: { raw: 100, refined: 180, returnRate: 0.375 },
    ore: { raw: 110, refined: 200, returnRate: 0.375 },
    hide: { raw: 95, refined: 170, returnRate: 0.375 },
    fiber: { raw: 90, refined: 165, returnRate: 0.375 },
    stone: { raw: 85, refined: 155, returnRate: 0.375 },
  };

  const cityTaxRates: Record<string, number> = {
    'Thetford': 0.15,
    'Bridgewatch': 0.18,
    'Lymhurst': 0.16,
    'Martlock': 0.17,
    'Fort Sterling': 0.19,
    'Caerleon': 0.12,
  };

  const calculateRefining = () => {
    const allCities = Object.keys(cityTaxRates);
    const newResults: RefineResult[] = [];

    allCities.forEach(city => {
      const data = refineData[selectedResource];
      const returnRate = withFocus ? data.returnRate * 1.53 : data.returnRate; // 53% mais com foco
      const refinedQuantity = quantity * returnRate;
      
      const rawCost = quantity * data.raw;
      const refinedValue = refinedQuantity * data.refined;
      const taxRate = cityTaxRates[city];
      const tax = refinedValue * taxRate;
      const profit = refinedValue - rawCost - tax;
      const profitMargin = (profit / rawCost) * 100;

      newResults.push({
        resource: selectedResource,
        city,
        rawCost,
        refinedValue,
        taxRate,
        tax,
        profit,
        profitMargin,
        withFocus,
        returnRate: returnRate * 100,
      });
    });

    // Ordenar por lucro
    newResults.sort((a, b) => b.profit - a.profit);
    setResults(newResults);
  };

  const resourceNames: Record<string, string> = {
    wood: 'Madeira → Tábuas',
    ore: 'Minério → Barras',
    hide: 'Couro Bruto → Couro',
    fiber: 'Fibra → Tecido',
    stone: 'Pedra → Blocos',
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Recycle size={32} />
              Calculadora de Refino
            </h1>
            <p className="text-gray-600">
              Compare custos e lucros de refino entre todas as cidades
            </p>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Configuração do Refino</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Recurso para Refinar
                </label>
                <select
                  value={selectedResource}
                  onChange={(e) => setSelectedResource(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  {Object.entries(resourceNames).map(([key, value]) => (
                    <option key={key} value={key}>{value}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantidade
                </label>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                  placeholder="100"
                  min="1"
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
                    Usar Foco (+53% retorno)
                  </span>
                </label>
              </div>
            </div>

            <button
              onClick={calculateRefining}
              className="mt-6 px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors flex items-center gap-2"
            >
              <TrendingUp size={20} />
              Comparar Cidades
            </button>
          </div>

          {/* Resultados */}
          {results.length > 0 && (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-800">
                  Comparação de Lucro por Cidade {withFocus && <span className="text-yellow-600">(com Foco)</span>}
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Cidade
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Taxa
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Custo Matéria
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Valor Refinado
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Imposto
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Lucro
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Margem
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {results.map((result, index) => (
                      <tr key={index} className={`hover:bg-gray-50 ${index === 0 ? 'bg-green-50' : ''}`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`font-medium ${index === 0 ? 'text-green-700' : 'text-gray-900'}`}>
                            {result.city} {index === 0 && '⭐'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{(result.taxRate * 100).toFixed(1)}%</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{result.rawCost.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{result.refinedValue.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-red-600">-{result.tax.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`font-bold ${result.profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {result.profit > 0 ? '+' : ''}{result.profit.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            result.profitMargin > 30 ? 'bg-green-100 text-green-800' :
                            result.profitMargin > 15 ? 'bg-yellow-100 text-yellow-800' :
                            result.profitMargin > 0 ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {result.profitMargin.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
