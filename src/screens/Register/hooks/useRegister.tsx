import { AuthRoutes } from "@constantes/routes";
import { useNavigation } from "@react-navigation/native";
import AuthService from "@service/AuthService";
import { useState } from "react";
import { Navigation } from "src/types/RootStackParamList";

export interface IParams {
  email: string;
  name: string;
  phone: string;
  password: string;
  confirmPassword: string;
  cpf: string;
  termsAndPrivacySection: boolean;
}

interface IErrors {
  email?: string;
  name?: string;
  phone?: string;
  password?: string;
  cpf?: string;
  confirmPassword?: string;
  termsAndPrivacySection?: string;
}

const staticParams: IParams = {
  email: "",
  name: "",
  phone: "",
  password: "",
  confirmPassword: "",
  cpf: "",
  termsAndPrivacySection: false,
};

const authService = new AuthService();

const useRegister = () => {
  const [params, setParams] = useState<IParams>(staticParams);
  const [loading, setLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<IErrors>({});
  const navigation = useNavigation<Navigation>();

  const onChangeParams = (key: keyof IParams, value: string | boolean) => {
    setParams((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetParams = () => {
    const newErrors: IErrors = {};

    if (!params.email.trim()) {
      newErrors.email = "E-mail é obrigatório";
    } else {
      const emailRegex = /\S+@\S+\.\S+/;
      if (!emailRegex.test(params.email)) {
        newErrors.email = "E-mail inválido";
      }
    }

    if (!params.name.trim()) {
      newErrors.name = "Nome é obrigatório";
    }

    if (!params.phone.trim()) {
      newErrors.phone = "Telefone é obrigatório";
    } else {
      const phoneRegex = /^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/;
      if (!phoneRegex.test(params.phone.replace(/\D/g, ''))) {
        newErrors.phone = "Telefone inválido";
      }
    }

    if (!params.password) {
      newErrors.password = "Senha é obrigatória";
    } else if (params.password.length < 6) {
      newErrors.password = "A senha deve ter no mínimo 6 caracteres";
    }

    if (params.password !== params.confirmPassword) {
      newErrors.confirmPassword = "As senhas não conferem";
    }

    if (!params.cpf.trim()) {
      newErrors.cpf = "CPF é obrigatório";
    }

    if (!params.termsAndPrivacySection) {
      newErrors.termsAndPrivacySection =
        "Aceite os Termos e a Política de Privacidade";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = async () => {
    const value = resetParams();
    setLoading(true);
    if (!value) {
      setLoading(false);
      return;
    }
    
    try {
      const response = await authService.register(params);
      
      switch (response.status) {
        case 201:
          navigation.navigate(AuthRoutes.REGISTER_ADDRESS);
          break;
        default:
          break;
      }
    } catch (error) {
      console.error('Erro no cadastro:', error);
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

export default useRegister;
