'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold mb-4 text-yellow-400">
            ⚔️ Mint of Albion
          </h1>
          <p className="text-2xl text-gray-300 mb-8">
            Plataforma Profissional de Economia para Albion Online
          </p>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
            Maximize seus lucros com análise econômica avançada, arbitragem inteligente, 
            cálculos de craft e refino, gestão de ilha e IA tática personalizada.
          </p>
          
          <div className="flex gap-4 justify-center">
            <Link
              href="/register"
              className="px-8 py-4 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg"
            >
              Começar Agora - Grátis
            </Link>
            <Link
              href="/login"
              className="px-8 py-4 bg-gray-700 text-white font-bold rounded-lg hover:bg-gray-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Já tenho conta
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">Arbitragem</h3>
            <p className="text-gray-400">
              Encontre as melhores oportunidades de compra e venda entre cidades e mercado negro
            </p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">⚙️</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">Craft & Refino</h3>
            <p className="text-gray-400">
              Calcule lucros com precisão considerando foco, taxas e preços de mercado
            </p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">IA Tática</h3>
            <p className="text-gray-400">
              5 níveis de inteligência artificial para recomendações personalizadas
            </p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">Painel de Fama</h3>
            <p className="text-gray-400">
              Gerencie suas especializações e otimize o uso do seu foco
            </p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">🌾</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">Gestão de Ilha</h3>
            <p className="text-gray-400">
              Controle plantações, animais e trabalhadores para máximo retorno
            </p>
          </div>

          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-yellow-500 transition-colors">
            <div className="text-4xl mb-4">🗺️</div>
            <h3 className="text-xl font-bold mb-2 text-yellow-400">Rotas</h3>
            <p className="text-gray-400">
              Planeje transporte com análise de risco, montarias e capacidade
            </p>
          </div>
        </div>

        {/* Pricing Preview */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold mb-8 text-yellow-400">Planos Disponíveis</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700">
              <h3 className="text-xl font-bold mb-2">Grátis</h3>
              <p className="text-gray-400 text-sm mb-4">Acesso manual aos dados</p>
              <p className="text-3xl font-bold text-yellow-400">R$ 0</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500">
              <h3 className="text-xl font-bold mb-2">Premium Básico</h3>
              <p className="text-gray-400 text-sm mb-4">IA Nível 1 - Cautelosa</p>
              <p className="text-3xl font-bold text-yellow-400">R$ 29</p>
            </div>
            <div className="bg-gray-800/50 p-6 rounded-xl border border-yellow-500">
              <h3 className="text-xl font-bold mb-2">Premium Avançado</h3>
              <p className="text-gray-400 text-sm mb-4">IA Níveis 1-3</p>
              <p className="text-3xl font-bold text-yellow-400">R$ 59</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 p-6 rounded-xl">
              <h3 className="text-xl font-bold mb-2 text-gray-900">IA Pro</h3>
              <p className="text-gray-800 text-sm mb-4">IA Nível 4 Preditiva</p>
              <p className="text-3xl font-bold text-gray-900">R$ 99</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© 2025 Mint of Albion - Projeto liderado por Artur FBN</p>
        </div>
      </footer>
    </div>
  );
}
