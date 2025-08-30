import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class CreateHospitalDto {
  @IsString()
  @IsNotEmpty({ message: `Nom kiritilishi shart` })
  name: string;

  @IsString()
  @IsNotEmpty({ message: `Manzil kiritilishi shart` })
  address: string;

  @IsString()
  @IsNotEmpty({ message: `Telefon raqam kiritilishi shart` })
  phone: string;

  @IsString()
  @IsNotEmpty({ message: `Email kiritilishi shart` })
  email: string;

  @IsInt()
  @IsNotEmpty({ message: `Xonalar soni kiritilishi shart` })
  established_year: number;
}
