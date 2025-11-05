# ⚔️ Mint of Albion

Plataforma web modular para jogadores de Albion Online com foco em análise econômica, arbitragem, craft, refino, gestão de ilha e IA tática.

## 🎮 Sobre o Projeto

Mint of Albion é uma plataforma profissional desenvolvida para auxiliar jogadores de Albion Online a tomar decisões econômicas mais lucrativas, oferecendo:

- **Análise de Arbitragem**: Encontre oportunidades de lucro entre cidades
- **Calculadoras de Craft e Refino**: Calcule lucros considerando foco e taxas
- **Painel de Fama**: Gerencie suas especializações
- **Gestão de Ilha**: Otimize plantações, animais e trabalhadores
- **IA Tática Modular**: 5 níveis de inteligência artificial para recomendações
- **Sistema de Planos**: Monetização escalonada por funcionalidades

## 🚀 Tecnologias Utilizadas

- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Backend**: Firebase (Authentication + Realtime Database)
- **API Externa**: Albion Data Project
- **Ícones**: Lucide React

## 📦 Instalação

```bash
# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

## 🏗️ Estrutura do Projeto

```
mint-of-albion/
├── app/                      # App Router do Next.js
│   ├── login/               # Página de login
│   ├── register/            # Página de registro
│   ├── dashboard/           # Dashboard principal
│   ├── arbitragem/          # Módulo de arbitragem
│   ├── craft/               # Módulo de craft
│   ├── refino/              # Módulo de refino
│   ├── fama/                # Painel de fama
│   ├── ilha/                # Gestão de ilha
│   ├── rotas/               # Planejamento de rotas
│   ├── ia/                  # IA Tática
│   └── planos/              # Planos e preços
├── components/              # Componentes React
├── contexts/                # Contexts do React
├── lib/                     # Bibliotecas e utilitários
│   ├── firebase/            # Configuração Firebase
│   ├── services/            # Serviços (API Albion)
│   └── types/               # TypeScript types
└── public/                  # Arquivos estáticos
```

## 🎯 Funcionalidades Implementadas

### ✅ Sistema de Autenticação
- Registro de novos usuários
- Login com email/senha
- Logout e proteção de rotas

### ✅ Módulo de Arbitragem
- Comparação de preços entre cidades
- Cálculo automático de lucros
- Integração com API do Albion Data Project

### ✅ Calculadora de Craft
- Seleção de itens para craftar
- Suporte para foco (15% economia)
- Cálculo de lucro líquido com taxas

### ✅ Calculadora de Refino
- Comparação entre todas as cidades
- Taxas diferenciadas por cidade
- Ordenação por melhor lucro

### ✅ Painel de Fama
- Registro de especializações
- Salvamento no Firebase Realtime Database

### ✅ Gestão de Ilha
- Gerenciamento de produção
- Cálculo de lucro por ciclo

### ✅ IA Tática Modular
- 5 níveis de IA (0-4)
- Controle de acesso por plano

### ✅ Sistema de Planos
- 4 planos disponíveis (Grátis, Básico, Avançado, Pro)

## 🛣️ Próximos Passos

- [ ] Implementar lógica da IA Tática
- [ ] Integração com Stripe para pagamentos
- [ ] Módulo de Rotas completo
- [ ] Sistema de alertas
- [ ] Gráficos de histórico de preços

## 👨‍💻 Desenvolvedor

**Artur FBN** - Líder do Projeto

---

**Versão**: 1.0.0 (MVP)  
**Data**: Novembro de 2025  

⚔️ **Mint of Albion** - Maximize seus lucros no Albion Online!
