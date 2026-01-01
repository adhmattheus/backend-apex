import { SaleStatus } from '../../../domain/enums/SaleStatus';
import { SaleRepository } from '../../../domain/repositories/SaleRepository';

export class CancelSale {
  constructor(private readonly saleRepository: SaleRepository) {}

  async execute(id: string): Promise<void> {
    const sale = await this.saleRepository.findById(id);
    if (!sale) throw new Error('Sale not found');
    sale.status = SaleStatus.CANCELLED;
    await this.saleRepository.update(sale);
  }
}
