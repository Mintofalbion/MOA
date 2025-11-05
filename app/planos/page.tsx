'use client';

import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { Check, CreditCard } from 'lucide-react';

export default function PlanosPage() {
  const { userProfile } = useAuth();

  const plans = [
    {
      name: 'Grátis',
      price: 'R$ 0',
      period: '/mês',
      plan: 'free',
      features: [
        'Acesso a todos os módulos',
        'Análise manual de dados',
        'Arbitragem básica',
        'Calculadora de Craft/Refino',
        'Painel de Fama',
        'Gestão de Ilha',
      ],
      limitations: [
        'Sem IA Tática',
        'Dados atualizados a cada 6 horas',
      ],
      color: 'gray',
      highlight: false,
    },
    {
      name: 'Premium Básico',
      price: 'R$ 29',
      period: '/mês',
      plan: 'basic',
      features: [
        'Todos os recursos do Grátis',
        'IA Nível 1 - Busca Cautelosa',
        'Filtros automáticos de liquidez',
        'Dados atualizados a cada hora',
        'Suporte prioritário',
        'Até 5 alertas personalizados',
      ],
      color: 'blue',
      highlight: false,
    },
    {
      name: 'Premium Avançado',
      price: 'R$ 59',
      period: '/mês',
      plan: 'advanced',
      features: [
        'Todos os recursos do Básico',
        'IA Níveis 1, 2 e 3',
        'Análise de tendências',
        'Análise de risco detalhada',
        'Dados em tempo real',
        'Alertas ilimitados',
        'Exportação de relatórios',
      ],
      color: 'purple',
      highlight: true,
    },
    {
      name: 'IA Pro',
      price: 'R$ 99',
      period: '/mês',
      plan: 'pro',
      features: [
        'Todos os recursos do Avançado',
        'IA Nível 4 - Preditiva Personalizada',
        'Machine Learning customizado',
        'Integração completa com perfil',
        'Análise preditiva de mercado',
        'Recomendações personalizadas',
        'API de acesso aos dados',
        'Suporte VIP 24/7',
      ],
      color: 'yellow',
      highlight: false,
    },
  ];

  const getColorClasses = (color: string, isHighlight: boolean) => {
    const colors = {
      gray: {
        bg: 'bg-gray-100',
        border: 'border-gray-300',
        text: 'text-gray-800',
        button: 'bg-gray-600 hover:bg-gray-700',
      },
      blue: {
        bg: 'bg-blue-50',
        border: 'border-blue-300',
        text: 'text-blue-800',
        button: 'bg-blue-600 hover:bg-blue-700',
      },
      purple: {
        bg: 'bg-purple-50',
        border: 'border-purple-500',
        text: 'text-purple-800',
        button: 'bg-purple-600 hover:bg-purple-700',
      },
      yellow: {
        bg: 'bg-gradient-to-br from-yellow-400 to-yellow-500',
        border: 'border-yellow-500',
        text: 'text-gray-900',
        button: 'bg-gray-900 hover:bg-gray-800',
      },
    };
    return colors[color as keyof typeof colors] || colors.gray;
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
              <CreditCard size={32} />
              Planos e Preços
            </h1>
            <p className="text-gray-600">
              Escolha o plano ideal para maximizar seus lucros no Albion Online
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Plano atual: <span className="font-bold capitalize text-yellow-600">{userProfile?.plan}</span>
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => {
              const colors = getColorClasses(plan.color, plan.highlight);
              const isCurrentPlan = userProfile?.plan === plan.plan;

              return (
                <div
                  key={plan.plan}
                  className={`rounded-xl shadow-lg overflow-hidden ${
                    plan.highlight ? 'ring-4 ring-purple-500 transform scale-105' : ''
                  }`}
                >
                  {plan.highlight && (
                    <div className="bg-purple-500 text-white text-center py-2 font-bold text-sm">
                      ⭐ MAIS POPULAR
                    </div>
                  )}

                  <div className={`p-6 ${colors.bg}`}>
                    <h3 className={`text-2xl font-bold ${colors.text} mb-2`}>
                      {plan.name}
                    </h3>
                    <div className="mb-4">
                      <span className={`text-4xl font-bold ${colors.text}`}>
                        {plan.price}
                      </span>
                      <span className="text-gray-600">{plan.period}</span>
                    </div>

                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check size={18} className="text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </li>
                      ))}
                      {plan.limitations?.map((limitation, index) => (
                        <li key={`limit-${index}`} className="flex items-start gap-2">
                          <span className="text-red-500 flex-shrink-0">✗</span>
                          <span className="text-sm text-gray-600">{limitation}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      disabled={isCurrentPlan}
                      className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${
                        isCurrentPlan
                          ? 'bg-gray-400 cursor-not-allowed'
                          : colors.button
                      }`}
                    >
                      {isCurrentPlan ? 'Plano Atual' : plan.plan === 'free' ? 'Usar Grátis' : 'Assinar Agora'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Payment Info */}
          <div className="mt-12 bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Formas de Pagamento</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="text-4xl mb-2">💳</div>
                <h3 className="font-bold text-gray-800 mb-1">Cartão de Crédito</h3>
                <p className="text-sm text-gray-600">Pagamento recorrente automático</p>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl mb-2">📱</div>
                <h3 className="font-bold text-gray-800 mb-1">PIX</h3>
                <p className="text-sm text-gray-600">Aprovação instantânea</p>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl mb-2">🧾</div>
                <h3 className="font-bold text-gray-800 mb-1">Boleto</h3>
                <p className="text-sm text-gray-600">Aprovação em até 2 dias úteis</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Nota:</strong> O sistema de pagamentos está em desenvolvimento. 
                Em breve você poderá assinar diretamente pela plataforma usando Stripe.
              </p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
