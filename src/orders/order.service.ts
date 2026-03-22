import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

// ✅ define type OUTSIDE class
type User = {
  id: string;
  role: string;
  country: string;
};

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  createOrder(user: User) {
    return this.prisma.order.create({
      data: {
        userId: user.id,
        total: 500,
        status: 'PENDING',
        country: user.country,
      },
    });
  }
}