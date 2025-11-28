import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UserService } from './user.service.js';

@Resolver('User')
export class UserResolver {
  constructor(private userService: UserService) {}

  @Query('users')
  async getUsers() {
    return this.userService.allUsers();
  }

  @Mutation('createUser')
  async createUser(
    @Args('email') email: string,
    @Args('username') username: string,
  ) {
    return this.userService.createUser({ email, username });
  }
}
