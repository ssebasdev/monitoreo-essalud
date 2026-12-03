import { IsEnum, IsString, Length } from "class-validator";

export class FetchAppointmentEssaludDto {
    @IsString()
    @Length(2, 3)
    codCentro: string;

    @IsString()
    codServicioHosp: string;

    @IsString()
    codActSubAct: string;

    @IsString()
    @IsEnum(['0', '1', '2'])
    codTurnoDeseado: string;
}