import { Sale } from '../entities/Sale';

export interface SaleRepository {
  findById(id: string): Promise<Sale | null>;
  findAll(): Promise<Sale[]>;
  save(sale: Sale): Promise<void>;
  update(sale: Sale): Promise<void>;
  delete(id: string): Promise<void>;
}
