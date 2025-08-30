import {
  IsEnum,
  IsOptional,
  IsString,
  IsNotEmpty,
  IsEmail,
  MinLength,
  IsInt,
  Min,
  Max,
} from "class-validator";
import { UserRole } from "@prisma/client"; // 👈 shu joy muhim!

export class CreateUserDto {
  @IsString()
  @IsNotEmpty({ message: `Ism kiritilishi shart` })
  first_name: string;

  @IsString()
  @IsNotEmpty({ message: `Familiya kiritilishi shart` })
  last_name: string;

  @IsInt()
  @Min(18, { message: `Yosh 18 dan kichik bo‘lishi mumkin emas` })
  @Max(100, { message: `Yosh 100 dan katta bo‘lishi mumkin emas` })
  age: number;

  @IsEmail({}, { message: `Email noto‘g‘ri kiritilgan` })
  email: string;

  @IsString()
  @IsNotEmpty({ message: `Telefon raqam kiritilishi shart` })
  phone: string;

  @IsEnum(UserRole, {
    message: `Role faqat USER, ADMIN yoki DOCTOR bo‘lishi mumkin`,
  })
  @IsOptional()
  role?: UserRole; // 👈 string emas, Prisma enum!

  @IsString()
  @MinLength(6, { message: `Parol kamida 6 ta belgidan iborat bo‘lishi kerak` })
  password: string;
}
