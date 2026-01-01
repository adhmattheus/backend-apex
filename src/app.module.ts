// src/app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ProductsModule } from './product/products.module';

@Module({
  imports: [PrismaModule, ProductsModule],
})
export class AppModule {}
