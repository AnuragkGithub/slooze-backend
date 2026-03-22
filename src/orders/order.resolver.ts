import { Mutation, Resolver } from '@nestjs/graphql';
import { OrderService } from './order.service';

@Resolver()
export class OrderResolver {
  constructor(private service: OrderService) {}

  // 🛒 Create Order → ALL roles allowed
  @Mutation(() => String)
  async createOrder() {
    const user = {
      id: '1',
      role: 'MEMBER',
      country: 'INDIA',
    };

    const order = await this.service.createOrder(user);
    return JSON.stringify(order);
  }

  // 💳 Checkout → ONLY ADMIN & MANAGER
  @Mutation(() => String)
  async checkout() {
    const user = {
      id: '1',
      role: 'MEMBER',
      country: 'INDIA',
    };

    if (user.role === 'MEMBER') {
      return 'Not allowed to checkout';
    }

    return 'Payment successful';
  }

  // ❌ Cancel Order → ONLY ADMIN & MANAGER
  @Mutation(() => String)
  async cancelOrder() {
    const user = {
      id: '1',
      role: 'MEMBER',
      country: 'INDIA',
    };

    if (user.role === 'MEMBER') {
      return 'Not allowed to cancel';
    }

    return 'Order cancelled';
  }

  // 💰 Add Payment Method → ONLY ADMIN
  @Mutation(() => String)
  async addPaymentMethod() {
    const user = {
      id: '1',
      role: 'MANAGER',
      country: 'INDIA',
    };

    if (user.role !== 'ADMIN') {
      return 'Only admin can add payment method';
    }

    return 'Payment method added';
  }
}