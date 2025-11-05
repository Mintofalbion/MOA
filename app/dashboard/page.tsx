'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { TrendingUp, Hammer, Recycle, Trophy, Sprout, Map } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { userProfile } = useAuth();

  const modules = [
    {
      name: 'Arbitragem',
      description: 'Encontre oportunidades de lucro entre cidades',
      icon: TrendingUp,
      href: '/arbitragem',
      color: 'bg-blue-500',
    },
    {
      name: 'Craft',
      description: 'Calcule lucros de fabricação com precisão',
      icon: Hammer,
      href: '/craft',
      color: 'bg-orange-500',
    },
    {
      name: 'Refino',
      description: 'Compare custos de refino entre cidades',
      icon: Recycle,
      href: '/refino',
      color: 'bg-green-500',
    },
    {
      name: 'Painel de Fama',
      description: 'Gerencie suas especializações',
      icon: Trophy,
      href: '/fama',
      color: 'bg-yellow-500',
    },
    {
      name: 'Gestão da Ilha',
      description: 'Otimize sua produção agrícola',
      icon: Sprout,
      href: '/ilha',
      color: 'bg-emerald-500',
    },
    {
      name: 'Rotas',
      description: 'Planeje transportes com segurança',
      icon: Map,
      href: '/rotas',
      color: 'bg-purple-500',
    },
  ];

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Dashboard - Mint of Albion
            </h1>
            <p className="text-gray-600">
              Bem-vindo de volta! Seu plano atual: <span className="font-semibold capitalize text-yellow-600">{userProfile?.plan}</span>
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Plano Atual</p>
                  <p className="text-2xl font-bold text-gray-800 capitalize">{userProfile?.plan}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Módulos Disponíveis</p>
                  <p className="text-2xl font-bold text-gray-800">6</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Nível de IA</p>
                  <p className="text-2xl font-bold text-gray-800">
                    {userProfile?.plan === 'free' ? '0' : 
                     userProfile?.plan === 'basic' ? '1' : 
                     userProfile?.plan === 'advanced' ? '3' : '4'}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🧠</span>
                </div>
              </div>
            </div>
          </div>

          {/* Modules Grid */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Módulos Disponíveis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <Link
                    key={module.href}
                    href={module.href}
                    className="bg-white rounded-lg shadow hover:shadow-xl transition-all p-6 border border-gray-200 hover:border-yellow-400 group"
                  >
                    <div className={`w-12 h-12 ${module.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="text-white" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-yellow-600 transition-colors">
                      {module.name}
                    </h3>
                    <p className="text-gray-600">
                      {module.description}
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Upgrade Banner (apenas para plano free) */}
          {userProfile?.plan === 'free' && (
            <div className="mt-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-lg shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Desbloqueie todo o potencial da plataforma!
                  </h3>
                  <p className="text-gray-800">
                    Upgrade para Premium e tenha acesso à IA Tática, análises avançadas e muito mais.
                  </p>
                </div>
                <Link
                  href="/planos"
                  className="px-6 py-3 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-colors whitespace-nowrap"
                >
                  Ver Planos
                </Link>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
