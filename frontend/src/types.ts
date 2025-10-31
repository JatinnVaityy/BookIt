export interface Slot {
  _id: string;
  date: string;
  time: string;
  availableSeats: number;
}

export interface Experience {
  _id: string;
  title: string;
  description?: string;
  shortDescription?: string;
  pricePerPerson: number;
  location?: string;
  images?: string[];
  slots?: Slot[];
}

export interface PromoResponse {
  valid: boolean;
  message?: string;
  promo: {
    code: string;
    discountAmount: number;
  };
}
