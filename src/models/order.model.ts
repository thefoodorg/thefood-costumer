export class Order {
  constructor(
    public id: number,
    public user_id: number,
    public vendor_id: number,
    public status: string = 'pending',
    public subtotal: number,
    public service_fee: number = 0,
    public delivery_fee: number = 0,
    public total: number,
    public created_at: Date = new Date(),
    public updated_at: Date = new Date(),
    public deleted_at?: Date
  ) {}
}
