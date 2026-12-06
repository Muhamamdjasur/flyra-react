export interface CartItem {
  _id: string;
  quantity: number;
  name: string; // "KE941 Seoul → Tashkent"
  price: number;
  image: string;
  departureAt: string;
  international?: boolean; // passport must be valid 6 more months
}
