# 🔐 Configuração do Login com Google - Firebase

## ⚠️ IMPORTANTE: O erro "PERMISSION_DENIED" acontece porque o Google Auth não foi habilitado no Firebase Console.

Siga estes passos para configurar:

## 📋 Passo a Passo

### 1. Acesse o Firebase Console
- Vá para: https://console.firebase.google.com
- Faça login com sua conta Google

### 2. Selecione o Projeto
- Clique no projeto **"Mintofalbion"** (mintofalbion-18e80)

### 3. Acesse Authentication
- No menu lateral esquerdo, clique em **"Authentication"**
- Se for a primeira vez, clique em **"Get Started"** (Começar)

### 4. Configure o Método de Login
- Clique na aba **"Sign-in method"** (Método de login)
- Na lista de provedores, encontre **"Google"**

### 5. Habilite o Google
- Clique em **"Google"**
- Ative o toggle (botão de ligar/desligar) para **"Enable"** (Habilitado)
- No campo **"Project support email"**, selecione seu email
- Clique em **"Save"** (Salvar)

### 6. Adicione Domínios Autorizados (se necessário)
- Ainda em "Sign-in method", role até **"Authorized domains"**
- Por padrão, `localhost` já está autorizado
- Se você for fazer deploy, adicione seu domínio de produção aqui

### 7. Teste a Configuração
- Volte para sua aplicação: http://localhost:3000/login
- Clique em **"Continuar com Google"**
- Agora deve funcionar! ✅

## 🔍 Verificação

Após configurar, você deve ver:
- ✅ Google habilitado na lista de provedores
- ✅ Status: "Enabled" (Habilitado)
- ✅ Email de suporte configurado

## ❌ Erros Comuns

### "PERMISSION_DENIED: Permission denied"
- **Causa**: Google não foi habilitado no Firebase Console
- **Solução**: Siga os passos 3-5 acima

### "auth/unauthorized-domain"
- **Causa**: Domínio não está autorizado
- **Solução**: Adicione o domínio em "Authorized domains"

### "auth/popup-closed-by-user"
- **Causa**: Usuário fechou o popup antes de completar
- **Solução**: Tente novamente

## 📸 Referência Visual

Após habilitar, você verá algo assim no console:

```
Providers
│
├─ Google          [Enabled] ✓
├─ Email/Password  [Enabled] ✓
└─ ...outros...    [Disabled]
```

## ⚡ Dica Rápida

Para desenvolvedores: O Firebase já está configurado no código com as credenciais corretas. Você só precisa **habilitar o provedor Google** no console do Firebase.

---

Se precisar de ajuda, consulte a documentação oficial:
https://firebase.google.com/docs/auth/web/google-signin
