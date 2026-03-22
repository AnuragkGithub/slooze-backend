import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  //Country-based filtering (ReBAC)
  findAll(user: any) {
    return this.prisma.restaurant.findMany({
      where: {
        country: user.country, // user can only see their country data
      },
    });
  }
}