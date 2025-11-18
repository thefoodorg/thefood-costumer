# Configuração Socket.IO no Backend NestJS

## 1. Instalar dependências no servidor

```bash
npm install @nestjs/websockets @nestjs/platform-socket.io socket.io
```

## 2. Criar Gateway WebSocket

```typescript
// src/orders/orders.gateway.ts
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class OrdersGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private userSockets = new Map<string, string>(); // userId -> socketId

  handleConnection(client: Socket) {
    const userId = client.handshake.auth.userId;
    if (userId) {
      this.userSockets.set(userId, client.id);
      console.log(`User ${userId} connected with socket ${client.id}`);
    }
  }

  handleDisconnect(client: Socket) {
    const userId = Array.from(this.userSockets.entries())
      .find(([, socketId]) => socketId === client.id)?.[0];
    
    if (userId) {
      this.userSockets.delete(userId);
      console.log(`User ${userId} disconnected`);
    }
  }

  @SubscribeMessage('order:join')
  handleJoinOrder(@MessageBody() orderId: string, @ConnectedSocket() client: Socket) {
    client.join(`order:${orderId}`);
    console.log(`Client joined order room: ${orderId}`);
  }

  @SubscribeMessage('order:leave')
  handleLeaveOrder(@MessageBody() orderId: string, @ConnectedSocket() client: Socket) {
    client.leave(`order:${orderId}`);
    console.log(`Client left order room: ${orderId}`);
  }

  // Emitir atualização de status do pedido
  emitOrderStatusUpdate(orderId: string, status: string) {
    this.server.to(`order:${orderId}`).emit('order:status-updated', orderId, status);
  }

  // Emitir confirmação de pagamento PIX
  emitPixPaymentConfirmed(orderId: string) {
    this.server.to(`order:${orderId}`).emit('payment:pix-confirmed', orderId);
  }

  // Emitir expiração de PIX
  emitPixExpired(orderId: string) {
    this.server.to(`order:${orderId}`).emit('payment:pix-expired', orderId);
  }
}
```

## Benefícios da implementação Socket.IO:

✅ **Tempo real**: Atualizações instantâneas sem polling
✅ **Eficiência**: Menor uso de recursos e bateria
✅ **Confiabilidade**: Reconexão automática
✅ **Escalabilidade**: Suporte a múltiplos clientes
✅ **Experiência**: Interface mais responsiva