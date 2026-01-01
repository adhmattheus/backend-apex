import { PaymentStatus } from '../../../domain/enums/PaymentStatus';
import { PaymentRepository } from '../../../domain/repositories/PaymentRepository';

export class MarkPaymentAsPaid {
  constructor(private readonly paymentRepository: PaymentRepository) {}

  async execute(id: string): Promise<void> {
    const payment = await this.paymentRepository.findById(id);
    if (!payment) throw new Error('Payment not found');
    payment.status = PaymentStatus.COMPLETED;
    payment.paidAt = new Date();
    await this.paymentRepository.update(payment);
  }
}
