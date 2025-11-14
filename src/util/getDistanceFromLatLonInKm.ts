/**
 * Calcula a distância em km entre duas coordenadas usando a fórmula de Haversine.
 *
 * @param lat1 Latitude do ponto 1
 * @param lon1 Longitude do ponto 1
 * @param lat2 Latitude do ponto 2
 * @param lon2 Longitude do ponto 2
 *
 * @returns Distância em km
 *
 * @example
 * const restaurant = { latitude: -23.561684, longitude: -46.655981 };
 * const user = { latitude: -23.55052, longitude: -46.633308 };
 *
 * const distance = getDistanceFromLatLonInKm(
 *   restaurant.latitude,
 *   restaurant.longitude,
 *   user.latitude,
 *   user.longitude
 * );
 * console.log(`Distância: ${distance.toFixed(2)} km`);
 *
 * @example
 * Calcular a taxa de entrega
 * Se o restaurante definiu um preço por km, você multiplica a distância pelo preço por km:
 *
 * const pricePerKm = 2.5; // R$ 2,50 por km
 * const deliveryFee = distance * pricePerKm;
 *
 * console.log(`Taxa de entrega: R$ ${deliveryFee.toFixed(2)}`);
 *
 * Se o restaurante já tem uma taxa base + preço por km:
 *
 * const baseFee = 5.0; // taxa fixa
 * const deliveryFee = baseFee + distance * pricePerKm;
 *
 * console.log(`Taxa de entrega: R$ ${deliveryFee.toFixed(2)}`);
 *
 */
export const getDistanceFromLatLonInKm = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371; // Raio da Terra em km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c; // Distância em km
  return d;
};

function deg2rad(deg: number) {
  return deg * (Math.PI / 180);
}
