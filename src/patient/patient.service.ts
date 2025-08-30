import { Injectable, ConflictException, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PatientService {
  constructor(private readonly prisma: PrismaService) {}

 async create(createPatientDto: CreatePatientDto) {
  try {
    return await this.prisma.patient.create({
      data: {
        first_name: createPatientDto.first_name,
        last_name: createPatientDto.last_name,
        age: createPatientDto.age,
        birth_date: new Date(createPatientDto.birth_date),
        gender: createPatientDto.gender,
        phone: createPatientDto.phone,
        email: createPatientDto.email,
        address: createPatientDto.address,
        hospital_id: createPatientDto.hospital_id,
      },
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


  async findAll() {
    return this.prisma.patient.findMany({
      include: { hospital: true, appointments: true },
    });
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: { hospital: true, appointments: true },
    });

    if (!patient) {
      throw new NotFoundException(`Patient with id ${id} not found`);
    }

    return patient;
  }

 async update(id: number, updatePatientDto: UpdatePatientDto) {
  try {
    const data = Object.fromEntries(
      Object.entries(updatePatientDto).filter(([_, v]) => v !== undefined)
    );

    return await this.prisma.patient.update({
      where: { id },
      data,
      include: { hospital: true, appointments: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Patient with id ${id} not found`);
      }
      if (error.code === 'P2002') {
        const target = (error.meta?.target as string[]) || [];
        throw new ConflictException(`${target.join(', ')} already exists`);
      }
    }
    throw new InternalServerErrorException(error.message);
  }
}


  async remove(id: number) {
    try {
      return await this.prisma.patient.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`Patient with id ${id} not found`);
      }
      throw new InternalServerErrorException(error.message);
    }
  }
}
