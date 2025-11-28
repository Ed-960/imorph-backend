import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from 'src/core/prisma/prisma.service.js';

@Injectable()
export class CronService {
  public constructor(private readonly prismaService: PrismaService) {}

  @Cron(CronExpression.EVERY_DAY_AT_4AM)
  public async somefunc() {
    console.log();

    try {
    } catch (error) {}
  }
}
