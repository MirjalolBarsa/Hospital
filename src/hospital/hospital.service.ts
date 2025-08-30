import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { CreateHospitalDto } from "./dto/create-hospital.dto";
import { UpdateHospitalDto } from "./dto/update-hospital.dto";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class HospitalService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createHospitalDto: CreateHospitalDto) {
    try {
      return await this.prisma.hospital.create({
        data: createHospitalDto,
      });
    } catch (error) {
      if (error.code === "P2002") {
        if (error.meta?.target?.includes("phone")) {
          throw new ConflictException("Phone already exists");
        }
        if (error.meta?.target?.includes("email")) {
          throw new ConflictException("Email already exists");
        }
        throw new ConflictException("Unique field already exists");
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async findAll() {
    return this.prisma.hospital.findMany();
  }

  async findOne(id: number) {
    const hospital = await this.prisma.hospital.findUnique({
      where: { id },
    });
    if (!hospital) {
      throw new NotFoundException(`Hospital with id ${id} not found`);
    }
    return hospital;
  }

  async update(id: number, updateHospitalDto: UpdateHospitalDto) {
    try {
      return await this.prisma.hospital.update({
        where: { id },
        data: updateHospitalDto,
      });
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Hospital with id ${id} not found`);
      }
      if (error.code === "P2002") {
        if (error.meta?.target?.includes("phone")) {
          throw new ConflictException("Phone already exists");
        }
        if (error.meta?.target?.includes("email")) {
          throw new ConflictException("Email already exists");
        }
        throw new ConflictException("Unique field already exists");
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.hospital.delete({
        where: { id },
      });

      return {
        message: `Hospital with id ${id} deleted successfully`,
      };
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Hospital with id ${id} not found`);
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }
}
