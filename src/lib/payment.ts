import { PaymentMethod } from "./enums/payment.enum";

/**
 * DEMO PAYMENT
 * card details are checked here only, they are never sent to the backend
 */

export interface PaymentOption {
  method: PaymentMethod;
  label: string;
  kind: "app" | "local-card" | "card"; // app: Toss, KakaoPay; local-card: SMS code; card: CVC
  color: string;
  textColor: string;
  prefix?: RegExp; // card number start
  testCard?: string; // Luhn-valid number for trying the demo
}

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    method: PaymentMethod.TOSS,
    label: "toss",
    kind: "app",
    color: "#0064ff",
    textColor: "#ffffff",
  },
  {
    method: PaymentMethod.KAKAOPAY,
    label: "kakaopay",
    kind: "app",
    color: "#ffeb00",
    textColor: "#191919",
  },
  {
    method: PaymentMethod.UZCARD,
    label: "UZCARD",
    kind: "local-card",
    color: "#0a4ea1",
    textColor: "#ffffff",
    prefix: /^(8600|5614)/,
    testCard: "8600123456789012",
  },
  {
    method: PaymentMethod.HUMO,
    label: "HUMO",
    kind: "local-card",
    color: "#00a651",
    textColor: "#ffffff",
    prefix: /^9860/,
    testCard: "9860123456789015",
  },
  {
    method: PaymentMethod.VISA,
    label: "VISA",
    kind: "card",
    color: "#1a1f71",
    textColor: "#ffffff",
    prefix: /^4/,
    testCard: "4242424242424242",
  },
  {
    method: PaymentMethod.MASTERCARD,
    label: "Mastercard",
    kind: "card",
    color: "#15171c",
    textColor: "#ffffff",
    prefix: /^(5[1-5]|2[2-7])/,
    testCard: "5555555555554444",
  },
];

export const DEMO_SMS_CODE = "123456";

export const findOption = (method: PaymentMethod): PaymentOption =>
  PAYMENT_OPTIONS.find((option) => option.method === method) as PaymentOption;

/** "8600123412341234" => "8600 1234 1234 1234" **/
export const formatCardNumber = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

/** "1228" => "12/28" **/
export const formatExpiry = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

/** Luhn algorithm: every real card number passes it **/
export const luhnCheck = (number: string): boolean => {
  let sum = 0;
  number
    .split("")
    .reverse()
    .forEach((char, index) => {
      let digit = Number(char);
      if (index % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    });
  return number.length > 0 && sum % 10 === 0;
};

export interface CardInput {
  number: string;
  expiry: string; // MM/YY
  cvc: string;
  holder: string;
}

/** returns a problem text, or null when the card looks right **/
export const checkCard = (
  option: PaymentOption,
  card: CardInput
): string | null => {
  const number = card.number.replace(/\s/g, "");
  if (!/^\d{16}$/.test(number)) return "Card number must have 16 digits!";
  if (option.prefix && !option.prefix.test(number))
    return `This is not a ${option.label} card number!`;
  if (!luhnCheck(number)) return "Card number is wrong, please check it!";

  const match = card.expiry.match(/^(\d{2})\/(\d{2})$/);
  const month = match ? Number(match[1]) : 0;
  if (!match || month < 1 || month > 12) return "Expiry date must be MM/YY!";
  const lastDay = new Date(2000 + Number(match[2]), month, 0, 23, 59, 59);
  if (lastDay < new Date()) return "This card is expired!";

  if (option.kind === "card") {
    if (!/^\d{3}$/.test(card.cvc)) return "CVC must have 3 digits!";
    if (card.holder.trim().length < 3)
      return "Please write the card holder name!";
  }
  return null;
};
