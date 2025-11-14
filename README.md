
# 📂 Estrutura de Pastas – React Native

Este documento descreve a arquitetura de pastas utilizada no projeto.
A ideia é manter organização, escalabilidade e fácil manutenção.

## 🗂 Estrutura

```
project-root/
│── assets/                # Imagens, fontes, ícones, lotties (arquivos estáticos)
│── src/
│   ├── api/               # Configuração de API e chamadas HTTP
│   ├── components/        # Componentes reutilizáveis (botões, inputs, cards, etc.)
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── styles.ts
│   │   │   └── index.ts
│   ├── constants/         # Constantes globais (cores, textos fixos, chaves de storage)
│   │   ├── colors.ts
│   │   ├── storageKeys.ts
│   │   └── index.ts
│   ├── hooks/             # Custom hooks (ex: useAuth, useTheme)
│   ├── navigation/        # Configuração de rotas (React Navigation)
│   ├── screens/           # Telas principais da aplicação
│   │   ├── Home/
│   │   │   ├── Home.tsx
│   │   │   ├── styles.ts
│   │   │   └── index.ts
│   │   └── Login/
│   ├── services/          # Serviços externos ou utilitários (ex: auth, AsyncStorage, notificações)
│   ├── store/             # Estado global (Context API, Redux, Zustand)
│   ├── types/             # Tipagens globais (TypeScript)
│   ├── utils/             # Funções utilitárias/helpers
│   └── App.tsx            # Ponto de entrada da aplicação
│
├── .env                   # Variáveis de ambiente
├── package.json
└── tsconfig.json
```

## 📖 Descrição dos Diretórios

### `assets/`

Esta pasta contém todos os arquivos estáticos do projeto, incluindo:

- **Imagens:** `.png`, `.jpg`, `.svg`
- **Fontes personalizadas**
- **Ícones**
- **Animações Lottie`


### `src/api/`

Esta pasta centraliza todas as chamadas à API do projeto:

- **Configuração do Axios** para requisições HTTP
- **Funções de requisição**: `GET`, `POST`, `PUT`, `DELETE`


# Estrutura de Pastas do Projeto React Native

### `assets/`
Contém arquivos estáticos do projeto, incluindo:
- **Imagens:** `.png`, `.jpg`, `.svg`
- **Fontes personalizadas**
- **Ícones**
- **Animações Lottie`

### `src/api/`
Centraliza todas as chamadas à API do projeto:
- **Configuração do Axios** para requisições HTTP
- **Funções de requisição**: `GET`, `POST`, `PUT`, `DELETE`

### `src/constants/`
Contém constantes globais para evitar repetição de código:
- `colors.ts` → paleta de cores
- `storageKeys.ts` → chaves usadas no AsyncStorage
- `index.ts` → export centralizado

### `src/hooks/`
Custom hooks que abstraem lógicas reutilizáveis:
- `useAuth.ts`
- `useTheme.ts`

### `src/navigation/`
Gerencia rotas e navegação com React Navigation:
- `AppStack.tsx`
- `AuthStack.tsx`
- `BottomTabs.tsx`

### `src/screens/`
Cada tela da aplicação, seguindo estrutura de componente isolado (`styles.ts` e `index.ts`):
- `Home/`
- `Login/`
- `Profile/`

### `src/services/`
Serviços de integração ou utilitários:
- `auth.ts` → autenticação
- `storage.ts` → abstração do AsyncStorage
- `notifications.ts` → push notifications

### `src/store/`
Gerencia o estado global da aplicação:
- Pode usar Context API, Redux Toolkit ou Zustand

### `src/types/`
Centraliza tipagens TypeScript:
- `User.ts`
- `Auth.ts`
- `index.ts`

### `src/utils/`
Funções utilitárias/helpers:
- `formatDate.ts`
- `currency.ts`
- `validators.ts`
