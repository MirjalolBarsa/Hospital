import { PrismaModule } from "./prisma/prisma.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { UserModule } from "./user/user.module";
import { HospitalModule } from "./hospital/hospital.module";
import { DepartmentModule } from "./department/department.module";
import { DoctorModule } from './doctor/doctor.module';
import { AppointmentModule } from './appointment/appointment.module';
import { PatientModule } from './patient/patient.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env" }),
    PrismaModule,
    UserModule,
    HospitalModule,
    DepartmentModule,
    DoctorModule,
    AppointmentModule,
    PatientModule,
  ],
  controllers: [],
  providers: [],
  exports: [UserModule, HospitalModule, DepartmentModule, PatientModule, AppointmentModule, DoctorModule],
})
export class AppModule {}
