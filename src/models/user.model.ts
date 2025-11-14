export class User {
  constructor(
    public id: number,
    public name: string,
    public email: string,
    public password: string,
    public is_active: boolean = true,
    public created_at: Date = new Date(),
    public updated_at: Date = new Date(),
    public deleted_at?: Date,
    public role: 'customer' | 'vendor' | 'admin' = 'customer'
  ) {}
}