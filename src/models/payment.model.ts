export class Payment {
  constructor(
    public method: "credit_card" | "debit_card" | "pix" | "cash",
    public status: "pending" | "approved" | "rejected" | "refunded"
  ) {}
}
