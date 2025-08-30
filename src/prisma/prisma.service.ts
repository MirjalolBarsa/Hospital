import { PrismaClient } from "@prisma/client";
import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    // Module ishga tushganda DB bilan ulanish
    await this.$connect();
  }

  async onModuleDestroy() {
    // Module to‘xtaganda DB ulanishni yopish
    await this.$disconnect();
  }
}
