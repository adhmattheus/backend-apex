import { Product } from '../../../domain/entities/Product';
import { ProductRepository } from '../../../domain/repositories/ProductRepository';
import { CreateProductDTO } from '../../dto/CreateProductDTO';

export class UpdateProduct {
  constructor(private readonly productRepository: ProductRepository) {}

  async execute(dto: CreateProductDTO): Promise<void> {
    const product = new Product(dto.id, dto.name, dto.price, dto.stock);
    await this.productRepository.update(product);
  }
}
