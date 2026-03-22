import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

import { PrismaService } from './prisma/prisma.service';
import { RestaurantResolver } from './restaurants/restaurant.resolver';
import { RestaurantService } from './restaurants/restaurant.service';
import { OrderResolver } from './orders/order.resolver';
import { OrderService } from './orders/order.service';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
    }),
  ],
  providers: [
    PrismaService,
    RestaurantResolver,
    RestaurantService,
    OrderResolver,
    OrderService,
  ],
})
export class AppModule {}
