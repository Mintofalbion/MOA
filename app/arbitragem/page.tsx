'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { fetchItemPrices, CITIES, SAMPLE_ITEMS, AlbionPriceData } from '@/lib/services/albionApi';
import { Search, TrendingUp, ArrowRight, Loader2 } from 'lucide-react';

interface ArbitrageResult {
  itemId: string;
  buyCity: string;
  sellCity: string;
  buyPrice: number;
  sellPrice: number;
  profit: number;
  profitMargin: number;
}

export default function ArbitragePage() {
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState('T4_PLANKS');
  const [results, setResults] = useState<ArbitrageResult[]>([]);
  const [error, setError] = useState('');

  const searchArbitrage = async () => {
    setLoading(true);
    setError('');
    
    try {
      const priceData = await fetchItemPrices([selectedItem], Array.from(CITIES));
      
      // Calcular oportunidades de arbitragem
      const opportunities: ArbitrageResult[] = [];
      
      for (let i = 0; i < priceData.length; i++) {
        for (let j = 0; j < priceData.length; j++) {
          if (i !== j) {
            const buyData = priceData[i];
            const sellData = priceData[j];
            
            if (buyData.sell_price_min > 0 && sellData.buy_price_max > 0) {
              const buyPrice = buyData.sell_price_min;
              const sellPrice = sellData.buy_price_max;
              const profit = sellPrice - buyPrice;
              const profitMargin = (profit / buyPrice) * 100;
              
              if (profit > 0) {
                opportunities.push({
                  itemId: selectedItem,
                  buyCity: buyData.city,
                  sellCity: sellData.city,
                  buyPrice,
                  sellPrice,
                  profit,
                  profitMargin,
                });
              }
            }
          }
        }
      }
      
      // Ordenar por margem de lucro
      opportunities.sort((a, b) => b.profitMargin - a.profitMargin);
      setResults(opportunities.slice(0, 10));
      
    } catch (err) {
      setError('Erro ao buscar dados da API. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchArbitrage();
  }, []);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              📊 Arbitragem de Mercado
            </h1>
            <p className="text-gray-600">
              Encontre as melhores oportunidades de lucro entre cidades
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Item
                </label>
                <select
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="T4_PLANKS">Tábuas T4</option>
                  <option value="T5_PLANKS">Tábuas T5</option>
                  <option value="T6_PLANKS">Tábuas T6</option>
                  <option value="T4_METALBAR">Barras de Metal T4</option>
                  <option value="T5_METALBAR">Barras de Metal T5</option>
                  <option value="T4_LEATHER">Couro T4</option>
                  <option value="T5_LEATHER">Couro T5</option>
                  <option value="T4_CLOTH">Tecido T4</option>
                  <option value="T5_CLOTH">Tecido T5</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={searchArbitrage}
                  disabled={loading}
                  className="w-full px-6 py-2 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <Search size={20} />
                      Buscar Oportunidades
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div className="mt-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Resultados */}
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <TrendingUp size={20} />
                Melhores Oportunidades
              </h2>
            </div>

            {results.length === 0 && !loading && (
              <div className="p-8 text-center text-gray-500">
                Nenhuma oportunidade encontrada. Tente outro item.
              </div>
            )}

            {results.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Comprar em
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Vender em
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Preço de Compra
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Preço de Venda
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Lucro
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Margem
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {results.map((result, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-medium text-gray-900">{result.buyCity}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <ArrowRight size={16} className="text-gray-400" />
                            <span className="font-medium text-gray-900">{result.sellCity}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{result.buyPrice.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-gray-900">{result.sellPrice.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-bold text-green-600">+{result.profit.toLocaleString()}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            result.profitMargin > 20 ? 'bg-green-100 text-green-800' :
                            result.profitMargin > 10 ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {result.profitMargin.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
