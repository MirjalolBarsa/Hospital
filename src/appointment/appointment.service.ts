import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class AppointmentService {
  constructor(private readonly prisma: PrismaService) {}

  // CREATE
  async create(createAppointmentDto: CreateAppointmentDto) {
    try {
      return await this.prisma.appointment.create({
        data: createAppointmentDto,
        include: { patient: true, doctor: true, department: true },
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

  // FIND ALL
  async findAll() {
    return this.prisma.appointment.findMany({
      include: { patient: true, doctor: true, department: true },
    });
  }

  // FIND ONE
  async findOne(id: number) {
    const appointment = await this.prisma.appointment.findUnique({
      where: { id },
      include: { patient: true, doctor: true, department: true },
    });
    if (!appointment) {
      throw new NotFoundException(`Appointment with id ${id} not found`);
    }
    return appointment;
  }

  // UPDATE
  async update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    try {
      return await this.prisma.appointment.update({
        where: { id },
        data: updateAppointmentDto,
        include: { patient: true, doctor: true, department: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Appointment with id ${id} not found`);
        }
        if (error.code === 'P2002') {
          const target = (error.meta?.target as string[]) || [];
          throw new ConflictException(`${target.join(', ')} already exists`);
        }
      }
      throw new InternalServerErrorException(error.message);
    }
  }

  // DELETE
  async remove(id: number) {
    try {
      return await this.prisma.appointment.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`Appointment with id ${id} not found`);
      }
      throw new InternalServerErrorException(error.message);
    }
  }
}
