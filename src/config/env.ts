import Constants from "expo-constants";

const ENV = Constants.expoConfig?.extra || {};

export default {
  API_URL: ENV.API_URL as string,
  PAYMENT_API_URL: ENV.PAYMENT_API_URL as string,
};
