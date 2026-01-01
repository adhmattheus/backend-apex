import { PaymentStatus } from '../enums/PaymentStatus';

export class Payment {
  constructor(
    public id: string,
    public saleId: string,
    public amount: number,
    public status: PaymentStatus,
    public method: string,
    public paidAt?: Date,
  ) {}
}
