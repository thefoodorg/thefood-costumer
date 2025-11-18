export class Vendor {
  constructor(
    public id: number,
    public name: string,
    public description: string,
    public logo_url: string,
    public banner_url: string,
    public rating: number,
    public location_id: number,
    public address: string,
    public is_open: boolean,
    public phone: string,
    public cuisine: string,
    public delivery_fee: number,
    public delivery_time: string,
    public created_at: Date,
    public updated_at: Date,
    public deleted_at?: Date,
    public is_active: boolean = true,
    public has_real_time_tracking: boolean = false
  ) {}
}
