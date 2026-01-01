import { Cash } from '../entities/Cash';

export interface CashRepository {
  findById(id: string): Promise<Cash | null>;
  findAll(): Promise<Cash[]>;
  save(cash: Cash): Promise<void>;
  update(cash: Cash): Promise<void>;
  delete(id: string): Promise<void>;
}
