export interface CreatePaymentDTO {
  id: string;
  saleId: string;
  amount: number;
  method: string;
}
