export class DeliveryAddress {
  constructor(
    public id: string,
    public title: string,
    public street: string,
    public number: string,
    public complement?: string,
    public neighborhood: string,
    public city: string,
    public state: string,
    public zip: string,
    public lat?: number,
    public lng?: number
  ) {}

  getFullAddress(): string {
    const complement = this.complement ? `, ${this.complement}` : '';
    return `${this.street}, ${this.number}${complement}`;
  }

  getLocationString(): string {
    return `${this.neighborhood} - ${this.city}, ${this.zip}`;
  }
}
