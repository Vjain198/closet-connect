export interface Content {
  id: string;
  creator: string;
  title: string;
  pricingOption: number; // 0 = Paid, 1 = Free, 2 = View Only
  imagePath: string;
  price: number;
}
