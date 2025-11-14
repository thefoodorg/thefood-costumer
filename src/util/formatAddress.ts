/**
 * Trata o endereço para manter apenas Rua, número e bairro.
 * Exemplo:
 * "Rua XV de Novembro, 789 - Batel, Curitiba - PR, 80230-110"
 * => "Rua XV de Novembro, 789 - Batel"
 */
export function formatAddress(address: string): string {
  // Divide pelo hífen ( - ) e pega apenas até o bairro
  const [ruaEBairro] = address.split(", ").join(",").split(/ - /, 2);

  // Garante que retorna só "Rua, número - bairro"
  return (
    address.split(",")[0] +
    ", " +
    address.split(",")[1].split(" - ")[0] +
    " - " +
    address.split(" - ")[1]
  );
}
