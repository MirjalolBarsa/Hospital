import { IsNotEmpty, IsInt, IsDateString, IsOptional, IsString } from "class-validator";

export class CreateAppointmentDto {
  @IsNotEmpty()
  @IsInt()
  patient_id: number;

  @IsNotEmpty()
  @IsInt()
  doctor_id: number;

  @IsNotEmpty()
  @IsInt()
  department_id: number;

  @IsNotEmpty()
  @IsDateString()
  scheduled_at: string; // ISO format (e.g. "2025-08-29T15:30:00Z")

  @IsNotEmpty()
  @IsString()
  status: string; // e.g. "scheduled", "completed", "canceled"

  @IsOptional()
  @IsString()
  notes?: string;
}
