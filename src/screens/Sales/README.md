# Módulo de Vendas - TheFood

## 📋 Visão Geral

O módulo de vendas permite que estabelecimentos (vendors) gerenciem suas vendas através do aplicativo do cliente, implementando multi-tenancy onde o mesmo usuário pode ser cliente e responsável por restaurante.

## 🎯 Funcionalidades

### 1. Dashboard de Vendas (`SalesDashboard`)
- **Métricas do dia**: Vendas totais, número de pedidos, ticket médio
- **Comparação**: Crescimento vs dia anterior
- **Gráfico semanal**: Vendas dos últimos 7 dias
- **Pedidos recentes**: Lista dos 5 últimos pedidos
- **Navegação rápida**: Acesso direto ao histórico completo

### 2. Lista de Vendas (`SalesList`)
- **Histórico completo**: Todos os pedidos do estabelecimento
- **Filtros avançados**: Por status, forma de pagamento, data
- **Busca**: Por ID do pedido ou nome do cliente
- **Pull-to-refresh**: Atualização manual dos dados
- **Paginação**: Carregamento otimizado de grandes listas

### 3. Detalhes da Venda (`SaleDetail`)
- **Timeline completa**: Acompanhamento do status do pedido
- **Informações do cliente**: Nome, telefone, endereço
- **Itens detalhados**: Lista completa com quantidades e valores
- **Resumo financeiro**: Breakdown de taxas e total
- **Ações contextuais**: Botões para alterar status conforme etapa atual

## 🔧 Arquitetura Técnica

### Serviços
```typescript
// SalesService.ts
- getSalesSummary(vendorId): Métricas do dashboard
- getVendorOrders(vendorId, filters): Lista filtrada de pedidos
- updateOrderStatus(orderId, status): Atualização de status
```

### Hooks Personalizados
```typescript
// useSales.ts
- Gerenciamento de estado centralizado
- Cache local de dados
- Sincronização automática
- Tratamento de erros
```

### Tipos TypeScript
```typescript
// sales.types.ts
- SalesMetrics: Métricas do dashboard
- SalesFilter: Filtros de busca
- OrderStatus: Estados do pedido
- TimelineStep: Etapas do processo
```

## 🎨 Padrões de UI/UX Seguidos

### Design System
- **Cores**: Paleta existente do projeto (`colors.primary`, etc.)
- **Tipografia**: Classes Tailwind consistentes
- **Espaçamento**: Padding/margin padronizados (px-4, py-3, etc.)
- **Componentes**: Reutilização do `HeaderComponent`, `ActivityIndicator`

### Navegação
- **Stack Navigation**: Integração com `AppStack.tsx` existente
- **Parâmetros**: Tipagem forte via `RootStackParamList`
- **Transições**: Animações nativas do React Navigation

### Estados de Loading
- **Skeleton screens**: Indicadores visuais durante carregamento
- **Pull-to-refresh**: Padrão nativo do FlatList
- **Estados vazios**: Mensagens e ícones informativos

## 📡 Integração com Backend

### Endpoints Utilizados
```
GET /orders/vendor/:id/summary     → Dashboard metrics
GET /orders/vendor/:id             → Lista de pedidos
GET /orders/:id                    → Detalhes do pedido
PATCH /orders/:id/status           → Atualizar status
```

### Fallbacks
- **Dados mock**: Quando endpoints não existem ainda
- **Cache local**: Usando AsyncStorage para offline
- **Tratamento de erro**: UX graceful em falhas de rede

## 🚀 Como Usar

### 1. Navegação Direta
```typescript
navigation.navigate('SalesDashboard');
navigation.navigate('SalesList');
navigation.navigate('SaleDetail', { orderId: '123' });
```

### 2. Componente de Acesso Rápido
```typescript
<VendorSalesCard 
  isVendor={true}
  todaySales={1250.50}
  todayOrders={15}
/>
```

### 3. Hook de Dados
```typescript
const { summary, orders, loading, updateOrderStatus } = useSales(vendorId);
```

## 🔄 Fluxo de Status do Pedido

```
pending → confirmed → preparing → ready → delivered
       ↘ cancelled
```

### Ações Disponíveis por Status
- **pending**: Confirmar ou Cancelar
- **confirmed**: Iniciar Preparo
- **preparing**: Marcar como Pronto
- **ready**: Marcar como Entregue
- **delivered/cancelled**: Nenhuma ação

## 📱 Responsividade

- **Layouts flexíveis**: Uso de Flexbox para diferentes tamanhos
- **Textos adaptativos**: Quebra automática em telas menores
- **Botões acessíveis**: Área de toque mínima de 44px
- **Contraste**: Cores com acessibilidade WCAG AA

## 🔮 Melhorias Futuras

### Funcionalidades
- [ ] Relatórios em PDF
- [ ] Notificações push para novos pedidos
- [ ] Integração com sistema de entregadores
- [ ] Analytics avançados (gráficos de pizza, barras)
- [ ] Exportação de dados (CSV, Excel)

### Performance
- [ ] Virtualização de listas longas
- [ ] Cache inteligente com TTL
- [ ] Lazy loading de imagens
- [ ] Otimização de re-renders

### UX
- [ ] Modo escuro
- [ ] Gestos de swipe para ações rápidas
- [ ] Filtros salvos
- [ ] Busca com autocomplete
- [ ] Ordenação customizável