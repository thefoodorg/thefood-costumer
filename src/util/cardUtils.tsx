import creditCardType from "credit-card-type";

import Visa from "@assets/card/visa.png";
import Mastercard from "@assets/card/mastercard.png";
import Amex from "@assets/card/amex.png";
import Diners from "@assets/card/diners.png";
import Discover from "@assets/card/discover.png";
import JCB from "@assets/card/jcd.jpg";
import Elo from "@assets/card/elo.png";
import Hipercard from "@assets/card/hipercard.png";

export const getCardBrand = (number: string) => {
  const result = creditCardType(number);
  if (!result || result.length === 0) return null;

  const brand = result[0].type;

  const brandData: Record<string, { icon: any; color: string }> = {
    visa: { icon: Visa, color: '#1A1F71' },
    mastercard: { icon: Mastercard, color: '#EB001B' },
    amex: { icon: Amex, color: '#006FCF' },
    diners: { icon: Diners, color: '#0079BE' },
    discover: { icon: Discover, color: '#FF6000' },
    jcb: { icon: JCB, color: '#006CB7' },
    elo: { icon: Elo, color: '#FFD700' },
    hipercard: { icon: Hipercard, color: '#D50000' },
  };

  const data = brandData[brand];
  return data ? { icon: data.icon, brand, color: data.color } : null;
};
