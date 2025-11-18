// src/constants/routes.ts

// Enum para rotas do Stack
export enum AppRoutes {
  BOTTOM_TABS = "BottomTabs",
  PROFILE = "Profile",
  VENDOR_DETAIL = "VendorDetail",
  FOOD_COMPLEMENT = "FoodDetail",
  ORDER = "Order",
  FINDER = "Finder",
  PAYMENT_METHOD = "PaymentMethod",
  CART = "Cart",
  CHECKOUT = "Checkout",
  ADDRESS_SELECT = "AddressSelect",
  ADDRESS_CREATE = "AddressCreate",
  PAYMENT_SELECT = "PaymentSelect",
  ADD_CARD = "AddCard",
  NOTIFICATION_PERMISSION = "NotificationPermission",
  PAYMENT_PROCESSING = "PaymentProcessing",
  PIX_PAYMENT = "PixPayment",
}

// Enum para rotas do Tab
export enum TabRoutes {
  HOME = "Home",
  PROFILE = "Profile",
  FAVORITE = "Favorite",
  LIST_ORDER = "listOrder",
  ORDER = "Order",
}

export enum AuthRoutes {
  LOGIN = "Login",
  REGISTER = "Register",
  REGISTER_ADDRESS = "RegisterAddress",
  PRELOAD = "Preload",
  ONBOARDING = "Onboarding",
  VERIFY_EMAIL = "VerifyEmail",
  NOTIFICATION_PERMISSION = "NotificationPermission",
}
