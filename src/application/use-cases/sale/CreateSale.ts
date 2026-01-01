import { Sale } from '../../../domain/entities/Sale';
import { SaleStatus } from '../../../domain/enums/SaleStatus';
import { SaleRepository } from '../../../domain/repositories/SaleRepository';
import { CreateSaleDTO } from '../../dto/CreateSaleDTO';

export class CreateSale {
  constructor(private readonly saleRepository: SaleRepository) {}

  async execute(dto: CreateSaleDTO): Promise<void> {
    const sale = new Sale(
      dto.id,
      dto.products,
      dto.total,
      SaleStatus.OPEN,
      [],
      new Date(),
    );
    await this.saleRepository.save(sale);
  }
}
