// Teste simples para verificar se o PaymentService está funcionando
const PaymentService = require('./src/services/PaymentService.ts');

console.log('✅ PaymentService importado com sucesso');
console.log('📋 Métodos disponíveis:', Object.getOwnPropertyNames(PaymentService.prototype));