export class Product {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public price: number,
    public rating: number,
    public cooking_time: number,
    public has_complement: boolean,
    public is_available: boolean,
    public public_cooking_time: number,
    public vendors_id: number
  ) {}
}
