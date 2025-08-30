import { 
  Injectable, 
  ConflictException, 
  NotFoundException, 
  InternalServerErrorException 
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class DoctorService {
  constructor(private readonly prisma: PrismaService) {}

  // ✅ CREATE
  async create(createDoctorDto: CreateDoctorDto) {
    try {
      return await this.prisma.doctor.create({
        data: createDoctorDto,
        include: { hospital: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const target = (error.meta?.target as string[]) || [];
          throw new ConflictException(`${target.join(', ')} already exists`);
        }
      }
      throw new InternalServerErrorException(error.message);
    }
  }

  // ✅ FIND ALL
  async findAll() {
    return this.prisma.doctor.findMany({
      include: { hospital: true, appointments: true },
    });
  }

  // ✅ FIND ONE
  async findOne(id: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: { hospital: true, appointments: true },
    });

    if (!doctor) {
      throw new NotFoundException(`Doctor with id ${id} not found`);
    }

    return doctor;
  }

  // ✅ UPDATE
  async update(id: number, updateDoctorDto: UpdateDoctorDto) {
    try {
      const data = Object.fromEntries(
        Object.entries(updateDoctorDto).filter(([_, v]) => v !== undefined)
      );

      return await this.prisma.doctor.update({
        where: { id },
        data,
        include: { hospital: true, appointments: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Doctor with id ${id} not found`);
        }
        if (error.code === 'P2002') {
          const target = (error.meta?.target as string[]) || [];
          throw new ConflictException(`${target.join(', ')} already exists`);
        }
      }
      throw new InternalServerErrorException(error.message);
    }
  }

  // ✅ DELETE
  async remove(id: number) {
    try {
      return await this.prisma.doctor.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`Doctor with id ${id} not found`);
      }
      throw new InternalServerErrorException(error.message);
    }
  }
}
