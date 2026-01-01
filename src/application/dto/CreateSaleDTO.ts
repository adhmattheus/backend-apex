export interface CreateSaleProduct {
  productId: string;
  quantity: number;
}

export interface CreateSaleDTO {
  id: string;
  products: CreateSaleProduct[];
  total: number;
}
