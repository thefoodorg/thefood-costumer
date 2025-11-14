export interface CustomerRegistration {
  // Etapa 1 - Básico
  name: string;
  phone: string;
  email: string;
  cpf: string;
  password: string;
  
  // Etapa 2 - Endereço (opcional para primeira etapa)
  address?: {
    zipCode: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    reference?: string;
  };
}