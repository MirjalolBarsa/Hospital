import { Global, Module } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

@Global() // Barcha joyda ishlatish uchun global qilib qo‘yiladi
@Module({
  providers: [PrismaService],
  exports: [PrismaService], // Boshqa modullarda ishlatish uchun export
})
export class PrismaModule {}
