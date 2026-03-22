import { Query, Resolver } from '@nestjs/graphql';
import { RestaurantService } from './restaurant.service';

@Resolver()
export class RestaurantResolver {
  constructor(private service: RestaurantService) {}

  @Query(() => String)
async restaurants() {
  const mockUser = {
    id: '1',
    role: 'ADMIN',
    country: 'INDIA'
  };

  const data = await this.service.findAll(mockUser);
  return JSON.stringify(data);
}
}
