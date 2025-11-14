import { AuthRoutes } from "@constantes/routes";
import { useNavigation } from "@react-navigation/native";
import { DeliveryAddress } from "@models/delivery-address.model";
import { useState } from "react";
import { Navigation } from "src/types/RootStackParamList";
import CepService from "@service/CepService";

interface IAddressParams {
  zipCode: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  reference: string;
}

interface IAddressErrors {
  zipCode?: string;
  street?: string;
  number?: string;
  neighborhood?: string;
  city?: string;
  state?: string;
}

const staticParams: IAddressParams = {
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
  reference: "",
};

const useRegisterAddress = () => {
  const [params, setParams] = useState<IAddressParams>(staticParams);
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<IAddressErrors>({});
  const navigation = useNavigation<Navigation>();
  const cepService = new CepService();

  const onChangeParams = (key: keyof IAddressParams, value: string) => {
    setParams((prev) => ({
      ...prev,
      [key]: value,
    }));
    
    // Buscar endereço automaticamente quando CEP for preenchido
    if (key === 'zipCode' && value.replace(/\D/g, '').length === 8) {
      searchAddress(value);
    }
  };

  const searchAddress = async (cep: string) => {
    try {
      const address = await cepService.searchCep(cep);
      if (address) {
        setParams(prev => ({
          ...prev,
          street: address.logradouro,
          neighborhood: address.bairro,
          city: address.localidade,
          state: address.uf,
        }));
      }
    } catch (error) {
      console.error('Erro ao buscar endereço:', error);
    }
  };

  const validateParams = () => {
    const newErrors: IAddressErrors = {};

    if (!params.zipCode.trim()) {
      newErrors.zipCode = "CEP é obrigatório";
    }

    if (!params.street.trim()) {
      newErrors.street = "Rua é obrigatória";
    }

    if (!params.number.trim()) {
      newErrors.number = "Número é obrigatório";
    }

    if (!params.neighborhood.trim()) {
      newErrors.neighborhood = "Bairro é obrigatório";
    }

    if (!params.city.trim()) {
      newErrors.city = "Cidade é obrigatória";
    }

    if (!params.state.trim()) {
      newErrors.state = "Estado é obrigatório";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async () => {
    const isValid = validateParams();
    if (!isValid) {
      return;
    }

    setLoading(true);
    
    try {
      // Criar instância do modelo DeliveryAddress
      const address = new DeliveryAddress(
        params.street,
        params.number,
        params.city,
        params.state,
        params.zipCode,
        0, // lat - seria obtido via geocoding
        0, // lng - seria obtido via geocoding  
        Math.random().toString(36).substring(2, 15)
      );
      
      // Salvar no backend
      // const response = await addressService.save(address);
      
      // Simular delay da API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      navigation.navigate(AuthRoutes.LOGIN);
    } catch (error) {
      console.error('Erro ao salvar endereço:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    params,
    onChangeParams,
    onSubmit,
    loading,
    errors,
  };
};

export default useRegisterAddress;