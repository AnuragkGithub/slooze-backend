import { ForbiddenException } from '@nestjs/common';

export function checkCountry(user, resource) {
  if (user.country !== resource.country) {
    throw new ForbiddenException('Country restriction');
  }
}
