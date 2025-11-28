import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/core/prisma/prisma.service.js';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async allUsers() {
    return this.prisma.user.findMany();
  }

  async createUser(data: { email: string; username: string }) {
    return this.prisma.user.create({ data });
  }
}
