# Integração com API NestJS - Guia de Implementação

Este documento descreve como usar os novos serviços e hooks implementados para integrar o app React Native com a API NestJS.

## 🔧 Dependências Adicionadas

```bash
npm install @react-native-async-storage/async-storage
```

## 📁 Novos Arquivos Criados

### Serviços (`src/services/`)
- `VendorService.ts` - Gerencia estabelecimentos
- `ProductService.ts` - Gerencia produtos
- `CategoryService.ts` - Gerencia categorias
- `OrderService.ts` - Gerencia pedidos
- `PaymentService.ts` - Gerencia pagamentos

### Hooks (`src/hooks/`)
- `useAuth.ts` - Autenticação e gerenciamento de usuário
- `useVendors.ts` - Lista e busca estabelecimentos
- `useProducts.ts` - Lista e busca produtos
- `useOrders.ts` - Gerencia pedidos do usuário
- `useCart.ts` - Carrinho de compras

### Utilitários
- `src/constants/storageKeys.ts` - Chaves do AsyncStorage
- `src/util/storage.ts` - Funções para AsyncStorage
- `src/types/api.ts` - Tipos da API

### Telas de Exemplo
- `src/screens/VendorList/` - Lista de estabelecimentos
- `src/screens/Checkout/` - Finalização de pedido

## 🚀 Como Usar

### 1. Autenticação

```tsx
import { useAuth } from '@hooks/useAuth';

const LoginScreen = () => {
  const { login, loading, isAuthenticated } = useAuth();

  const handleLogin = async () => {
    const result = await login(email, password);
    if (result.success) {
      // Usuário logado com sucesso
    }
  };
};
```

### 2. Listar Estabelecimentos

```tsx
import { useVendors } from '@hooks/useVendors';

const HomeScreen = () => {
  const { vendors, loading, error, refetch } = useVendors();

  return (
    <FlatList
      data={vendors}
      onRefresh={refetch}
      refreshing={loading}
      // ...
    />
  );
};
```

### 3. Produtos por Estabelecimento

```tsx
import { useProducts } from '@hooks/useProducts';

const RestaurantScreen = ({ route }) => {
  const { vendorId } = route.params;
  const { products, loading } = useProducts(vendorId);

  // produtos do estabelecimento específico
};
```

### 4. Carrinho de Compras

```tsx
import { useCart } from '@hooks/useCart';

const ProductScreen = () => {
  const { addItem, items, getSubtotal } = useCart();

  const handleAddToCart = () => {
    addItem(product, quantity);
  };
};
```

### 5. Finalizar Pedido

```tsx
import { useOrders } from '@hooks/useOrders';
import { useCart } from '@hooks/useCart';

const CheckoutScreen = () => {
  const { createOrder } = useOrders();
  const { items, getSubtotal, clearCart } = useCart();

  const handleCheckout = async () => {
    const orderData = {
      vendor_id: vendorId,
      items: items.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      })),
      subtotal: getSubtotal(),
      delivery_fee: 5.00,
      service_fee: getSubtotal() * 0.05,
      total: getSubtotal() + 5.00 + (getSubtotal() * 0.05),
    };

    const result = await createOrder(orderData);
    if (result.success) {
      clearCart();
      // Redirecionar para tela de sucesso
    }
  };
};
```

## 🔐 Autenticação JWT

O `HttpClient` foi atualizado para incluir automaticamente o token JWT nas requisições:

```typescript
// Token é automaticamente incluído no header Authorization
const response = await productService.getAll();
```

## 📱 Fluxo Completo do Cliente

1. **Login/Registro** → `useAuth`
2. **Navegar estabelecimentos** → `useVendors`
3. **Ver produtos** → `useProducts`
4. **Adicionar ao carrinho** → `useCart`
5. **Finalizar pedido** → `useOrders` + `PaymentService`
6. **Acompanhar pedidos** → `useOrders`

## 🎯 Próximos Passos

1. Integrar as telas existentes com os novos hooks
2. Implementar notificações push para status do pedido
3. Adicionar filtros e busca
4. Implementar sistema de favoritos
5. Adicionar avaliações e comentários

## 📋 Endpoints da API Utilizados

- `POST /auth/login` - Login
- `POST /auth/register` - Registro
- `GET /auth/me` - Perfil do usuário
- `GET /vendors` - Lista estabelecimentos
- `GET /vendors/:id` - Detalhes do estabelecimento
- `GET /products?vendor_id=:id` - Produtos por estabelecimento
- `GET /categories?vendor_id=:id` - Categorias por estabelecimento
- `POST /orders` - Criar pedido
- `GET /orders` - Pedidos do usuário
- `POST /payments` - Processar pagamento

Todos os endpoints que requerem autenticação recebem automaticamente o token JWT via interceptor do Axios.