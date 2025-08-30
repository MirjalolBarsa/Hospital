import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from "@nestjs/common";
import { CreateDepartmentDto } from "./dto/create-department.dto";
import { UpdateDepartmentDto } from "./dto/update-department.dto";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class DepartmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDepartmentDto: CreateDepartmentDto) {
    try {
      return await this.prisma.department.create({
        data: createDepartmentDto,
      });
    } catch (error) {
      if (error.code === "P2002") {
        throw new ConflictException("Department already exists");
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async findAll() {
    try {
      return await this.prisma.department.findMany();
    } catch (error) {
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async findOne(id: number) {
    try {
      const dep = await this.prisma.department.findUnique({
        where: { id },
      });
      if (!dep) {
        throw new NotFoundException(`Department with ID ${id} not found`);
      }
      return dep;
    } catch (error) {
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async update(id: number, updateDepartmentDto: UpdateDepartmentDto) {
    try {
      return await this.prisma.department.update({
        where: { id },
        data: updateDepartmentDto,
      });
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Department with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.department.delete({
        where: { id },
      });
      return { message: `Department with ID ${id} deleted successfully` };
    } catch (error) {
      if (error.code === "P2025") {
        throw new NotFoundException(`Department with ID ${id} not found`);
      }
      throw new InternalServerErrorException("Something went wrong");
    }
  }
}
