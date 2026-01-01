import { SaleStatus } from '../enums/SaleStatus';
import { Payment } from './Payment';

export class Sale {
  constructor(
    public id: string,
    public products: { productId: string; quantity: number }[],
    public total: number,
    public status: SaleStatus,
    public payments: Payment[] = [],
    public createdAt: Date = new Date(),
  ) {}
}
