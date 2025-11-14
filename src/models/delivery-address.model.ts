export class DeliveryAddress {
  constructor(
    public street: string,
    public number: string,
    public city: string,
    public state: string,
    public zip: string,
    public lat: number,
    public lng: number,
    public uuid: string
  ) {}
}
