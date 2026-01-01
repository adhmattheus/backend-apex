import { PrismaService } from '@/prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { CreateProductDTO } from '../application/dto/CreateProductDTO';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.product.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async create(dto: CreateProductDTO) {
    return this.prisma.product.create({
      data: {
        ...dto,
        createdById: uuidv4(),
      },
    });
  }
}
