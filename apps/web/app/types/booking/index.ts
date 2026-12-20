export interface FilterTab {
  id: string;
  label: string;
  count: number;
}

export interface PassengerInfo {
  name: string;
  phone: string;
  nationalId: string;
  gender: "male" | "female";
  saveToProfile?: boolean;
}

export type PaymentMethodId = "card" | "wallet" | "fawry";

export interface PaymentMethodOption {
  id: PaymentMethodId;
  title: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  icon?: string;
  logos?: string[];
  tags?: string[];
  component: string;
}