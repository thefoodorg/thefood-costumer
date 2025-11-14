import dayjs from "dayjs";

/**
 * Verifica se uma data de criação está dentro do período de "novo".
 *
 * @param createdAt Data de criação em formato string (ex: "2025-08-24")
 * @returns `true` se a data tiver até 30 dias, `false` caso contrário
 *
 * @example
 * const productDate = "2025-08-01";
 * if (isNew(productDate)) {
 *   console.log("Produto é novo!");
 * } else {
 *   console.log("Produto não é novo");
 * }
 */
export const isNew = (createdAt: string) => {
  const daysSinceCreation = dayjs().diff(dayjs(createdAt), "day");
  return daysSinceCreation <= 30; // até 30 dias considerado "Novo"
};
