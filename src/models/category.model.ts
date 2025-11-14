export class Category {
  constructor(
    public id: number,
    public name: string,
    public active: boolean,
    public image_url: string,
    public product_id: number,
    public vendors_id: number
  ) {}
}
