import { Payment } from '../../../domain/entities/Payment';
import { PaymentStatus } from '../../../domain/enums/PaymentStatus';
import { PaymentRepository } from '../../../domain/repositories/PaymentRepository';
import { CreatePaymentDTO } from '../../dto/CreatePaymentDTO';

export class CreatePayment {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(dto: CreatePaymentDTO): Promise<void> {
    const payment = new Payment(
      dto.id,
      dto.saleId,
      dto.amount,
      PaymentStatus.PENDING,
      dto.method,
    );
    await this.paymentRepository.save(payment);
  }
}
