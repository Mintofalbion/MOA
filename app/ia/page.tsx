'use client';

import { useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Brain, Lock } from 'lucide-react';

export default function IAPage() {
  const { userProfile } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState(0);

  const aiLevels = [
    {
      level: 0,
      name: 'Manual',
      plan: 'free',
      description: 'Sem IA. Acesso direto aos dados brutos para análise manual.',
      features: ['Acesso a todos os dados de mercado', 'Sem filtros automáticos', 'Análise manual completa'],
      locked: false,
    },
    {
      level: 1,
      name: 'Busca Cautelosa',
      plan: 'basic',
      description: 'IA focada em itens com alto giro e lucro seguro.',
      features: ['Filtro por liquidez alta', 'Margens de 5-15%', 'Baixo risco', 'Atualizações a cada hora'],
      locked: userProfile?.plan === 'free',
    },
    {
      level: 2,
      name: 'Busca Oportunista',
      plan: 'advanced',
      description: 'Margens maiores com giro moderado e risco calculado.',
      features: ['Margens de 15-30%', 'Liquidez média/alta', 'Análise de tendências', 'Atualizações a cada 30min'],
      locked: !['advanced', 'pro'].includes(userProfile?.plan || ''),
    },
    {
      level: 3,
      name: 'Busca Agressiva',
      plan: 'advanced',
      description: 'Altas margens com risco e baixa liquidez. Para traders experientes.',
      features: ['Margens acima de 30%', 'Aceita baixa liquidez', 'Análise de risco detalhada', 'Alertas em tempo real'],
      locked: !['advanced', 'pro'].includes(userProfile?.plan || ''),
    },
    {
      level: 4,
      name: 'IA Preditiva Personalizada',
      plan: 'pro',
      description: 'IA customizada baseada no seu perfil de fama, histórico e comportamento de mercado.',
      features: [
        'Análise preditiva com ML',
        'Recomendações baseadas no seu perfil',
        'Integração com painel de fama',
        'Alertas personalizados',
        'Análise de tendências futuras',
      ],
      locked: userProfile?.plan !== 'pro',
    },
  ];

  const currentLevel = aiLevels[selectedLevel];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <Brain size={32} className="text-purple-500" />
              IA Tática Modular
            </h1>
            <p className="text-gray-600">
              Escolha o nível de inteligência artificial para suas análises de mercado
            </p>
          </div>

          {/* Level Selector */}
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Selecione o Nível de IA</h2>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {aiLevels.map((level) => (
                <button
                  key={level.level}
                  onClick={() => !level.locked && setSelectedLevel(level.level)}
                  disabled={level.locked}
                  className={`px-6 py-3 rounded-lg font-bold whitespace-nowrap transition-all ${
                    selectedLevel === level.level
                      ? 'bg-yellow-500 text-gray-900 shadow-lg scale-105'
                      : level.locked
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {level.locked && <Lock size={14} className="inline mr-1" />}
                  Nível {level.level}
                </button>
              ))}
            </div>
          </div>

          {/* Current Level Details */}
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg p-8 mb-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{currentLevel.name}</h2>
                <p className="text-gray-600">{currentLevel.description}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-bold ${
                currentLevel.plan === 'free' ? 'bg-gray-200 text-gray-700' :
                currentLevel.plan === 'basic' ? 'bg-blue-100 text-blue-700' :
                currentLevel.plan === 'advanced' ? 'bg-purple-100 text-purple-700' :
                'bg-yellow-100 text-yellow-700'
              }`}>
                Plano: {currentLevel.plan.charAt(0).toUpperCase() + currentLevel.plan.slice(1)}
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-bold text-gray-800 mb-3">Características:</h3>
              <ul className="space-y-2">
                {currentLevel.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {currentLevel.locked && (
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-800 font-medium flex items-center gap-2">
                  <Lock size={18} />
                  Este nível de IA requer upgrade de plano
                </p>
                <a
                  href="/planos"
                  className="mt-2 inline-block px-4 py-2 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors"
                >
                  Ver Planos
                </a>
              </div>
            )}
          </div>

          {/* Sample Results */}
          {!currentLevel.locked && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Recomendações da IA - Nível {currentLevel.level}
              </h3>
              
              {selectedLevel === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Brain size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>Modo manual selecionado. Navegue pelos módulos para análise manual dos dados.</p>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Brain size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>Sistema de IA em desenvolvimento. Em breve você terá recomendações automáticas baseadas neste nível.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
