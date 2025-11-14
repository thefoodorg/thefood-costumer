import { Complement } from "./complement.model";

export class OrderItem {
  constructor(
    public product_id: number,
    public name: string,
    public quantity: number,
    public unit_price: number,
    public subtotal: number,
    public image: string,
    public description?: string,
    public complement: Complement[] = []
  ) {}
}
