'use client';

import { useState, useEffect } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Trophy, Save } from 'lucide-react';
import { ref, set, get } from 'firebase/database';
import { database } from '@/lib/firebase/config';

interface FameCategory {
  [key: string]: number;
}

interface FameData {
  weapons: FameCategory;
  armor: FameCategory;
  helmets: FameCategory;
  boots: FameCategory;
  capes: FameCategory;
  bags: FameCategory;
  foods: FameCategory;
  potions: FameCategory;
  tools: FameCategory;
  gathering: FameCategory;
  refining: FameCategory;
  baseCity: string;
  hasPremium: boolean;
  useFocus: boolean;
  lastUpdated: string;
}

export default function FamaPage() {
  const { user } = useAuth();
  const [fameData, setFameData] = useState<FameData>({
    weapons: {},
    armor: {},
    helmets: {},
    boots: {},
    capes: {},
    bags: {},
    foods: {},
    potions: {},
    tools: {},
    gathering: {},
    refining: {},
    baseCity: 'Thetford',
    hasPremium: false,
    useFocus: true,
    lastUpdated: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadFameData();
  }, [user]);

  const loadFameData = async () => {
    if (!user) return;

    try {
      const fameRef = ref(database, `fame/${user.uid}`);
      const snapshot = await get(fameRef);
      
      if (snapshot.exists()) {
        setFameData(snapshot.val());
      }
    } catch (error) {
      console.error('Erro ao carregar dados de fama:', error);
    }
  };

  const saveFameData = async () => {
    if (!user) return;

    setSaving(true);
    setMessage('');

    try {
      const updatedData = {
        ...fameData,
        lastUpdated: new Date().toISOString(),
      };

      const fameRef = ref(database, `fame/${user.uid}`);
      await set(fameRef, updatedData);
      
      setFameData(updatedData);
      setMessage('Dados salvos com sucesso!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Erro ao salvar dados');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const updateCategory = (category: keyof FameData, field: string, value: any) => {
    setFameData(prev => ({
      ...prev,
      [category]: typeof prev[category] === 'object' && !Array.isArray(prev[category])
        ? { ...(prev[category] as FameCategory), [field]: value }
        : value,
    }));
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Trophy size={32} className="text-yellow-500" />
              Painel de Fama
            </h1>
            <p className="text-gray-600">
              Gerencie suas especializações para otimizar o uso de foco e maximizar lucros
            </p>
          </div>

          {/* Configurações Gerais */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Configurações Gerais</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cidade Base
                </label>
                <select
                  value={fameData.baseCity}
                  onChange={(e) => updateCategory('baseCity', '', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500"
                >
                  <option value="Thetford">Thetford</option>
                  <option value="Bridgewatch">Bridgewatch</option>
                  <option value="Lymhurst">Lymhurst</option>
                  <option value="Martlock">Martlock</option>
                  <option value="Fort Sterling">Fort Sterling</option>
                  <option value="Caerleon">Caerleon</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fameData.hasPremium}
                    onChange={(e) => updateCategory('hasPremium', '', e.target.checked)}
                    className="w-5 h-5 text-yellow-500 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Conta Premium</span>
                </label>
              </div>

              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={fameData.useFocus}
                    onChange={(e) => updateCategory('useFocus', '', e.target.checked)}
                    className="w-5 h-5 text-yellow-500 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Usar Foco</span>
                </label>
              </div>
            </div>
          </div>

          {/* Craft Fame */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">🔨 Fama de Craft</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Armas</h3>
                <div className="space-y-2">
                  {['Espadas', 'Machados', 'Arcos', 'Cajados', 'Bestas', 'Lanças'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <label className="text-sm text-gray-600 w-32">{item}</label>
                      <input
                        type="number"
                        placeholder="Nível (0-100)"
                        className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-yellow-500"
                        value={fameData.weapons[item] || ''}
                        onChange={(e) => updateCategory('weapons', item, Number(e.target.value))}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Equipamentos</h3>
                <div className="space-y-2">
                  {['Armaduras', 'Capacetes', 'Botas', 'Capas', 'Bolsas'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <label className="text-sm text-gray-600 w-32">{item}</label>
                      <input
                        type="number"
                        placeholder="Nível (0-100)"
                        className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-yellow-500"
                        value={fameData.armor[item] || ''}
                        onChange={(e) => updateCategory('armor', item, Number(e.target.value))}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Gathering & Refining Fame */}
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">⛏️ Fama de Coleta</h2>
              <div className="space-y-2">
                {['Madeira', 'Minério', 'Pedra', 'Fibra', 'Couro'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 w-32">{item}</label>
                    <input
                      type="number"
                      placeholder="Nível (0-100)"
                      className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-yellow-500"
                      value={fameData.gathering[item] || ''}
                      onChange={(e) => updateCategory('gathering', item, Number(e.target.value))}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">♻️ Fama de Refino</h2>
              <div className="space-y-2">
                {['Tábuas', 'Barras', 'Blocos', 'Tecido', 'Couro'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <label className="text-sm text-gray-600 w-32">{item}</label>
                    <input
                      type="number"
                      placeholder="Nível (0-100)"
                      className="flex-1 px-3 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-yellow-500"
                      value={fameData.refining[item] || ''}
                      onChange={(e) => updateCategory('refining', item, Number(e.target.value))}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center justify-between bg-white rounded-lg shadow p-6">
            <div>
              {fameData.lastUpdated && (
                <p className="text-sm text-gray-600">
                  Última atualização: {new Date(fameData.lastUpdated).toLocaleString('pt-BR')}
                </p>
              )}
              {message && (
                <p className={`text-sm font-medium ${message.includes('sucesso') ? 'text-green-600' : 'text-red-600'}`}>
                  {message}
                </p>
              )}
            </div>
            <button
              onClick={saveFameData}
              disabled={saving}
              className="px-6 py-3 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              <Save size={20} />
              {saving ? 'Salvando...' : 'Salvar Dados'}
            </button>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
