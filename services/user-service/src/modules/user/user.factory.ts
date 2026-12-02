import { UserRepository } from './user.repository';
import { UserService } from './user.service';
// Factory owns construction; callers depend on the service contract, not concrete setup.
export function createUserService():UserService { return new UserService(new UserRepository()); }
