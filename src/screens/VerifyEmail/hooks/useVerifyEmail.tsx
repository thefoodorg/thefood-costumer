import { useEffect, useRef, useState, useCallback } from "react";
import { TextInput } from "react-native";

const useVerifyEmail = (initialTime: number = 30, codeLength: number = 4) => {
  const [code, setCode] = useState<string[]>(Array(codeLength).fill(""));
  const [time, setTime] = useState(initialTime);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    onChangeCode(index, value);

    if (value && index < code.length - 1) {
      // Vai para o próximo input automaticamente
      inputRefs.current[index + 1]?.focus();
    }

    if (!value && index > 0) {
      // Se apagar, volta pro anterior
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onChangeCode = useCallback((index: number, value: string) => {
    setCode((prev) => {
      const newCode = [...prev];
      newCode[index] = value;
      return newCode;
    });
  }, []);

  const resetCode = useCallback(() => {
    setCode(Array(codeLength).fill(""));
    setTime(initialTime);
  }, [codeLength, initialTime]);

  const resendCode = useCallback(() => {
    resetCode();
  }, [resetCode]);

  const onSubmit = useCallback(() => {
    setLoading(true);
    const fullCode = code.join("");
    console.log("Código enviado:", fullCode);

    setLoading(false);
  }, [code]);

  useEffect(() => {
    if (time > 0) {
      timerRef.current = setTimeout(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    } else {
      clearTimeout(timerRef.current!);
    }

    return () => clearTimeout(timerRef.current!);
  }, [time]);

  return {
    code,
    time,
    inputRefs,
    loading,
    handleChange,
    onChangeCode,
    onSubmit,
    resendCode,
    resetCode,
  };
};

export default useVerifyEmail;
