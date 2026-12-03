import { IsNumber, Min } from "class-validator";

export class CreateAppointmentDto {
    @IsNumber()
    @Min(1)
    idEspecialidad: number;
}