import { Body, Controller, Delete, Get, Headers, Param, ParseIntPipe, Post } from '@nestjs/common';
import { EssaludService } from './essalud.service.js';
import { CreateAppointmentDto } from './dto/create-appointment.dto.js';

@Controller('essalud')
export class EssaludController {
    constructor(
        private readonly essaludService: EssaludService
    ) { }

    @Get('/cita/especialidad')
    async getSpecialties(
        @Headers('authorization') token: string,
        @Headers('x-cod-centro') centerCode: string,
    ) {
        return await this.essaludService.getSpecialtiesByCenter(token, centerCode);
    }

    @Get('/cita')
    async getAppointments(
        @Headers('x-num-documento') documentNumber: string
    ) {
        return await this.essaludService.getAppointmentsByDocument(documentNumber);
    }

    @Post('/cita')
    async createAppointment(
        @Headers('x-num-documento') documentNumber: string,
        @Body() body: CreateAppointmentDto
    ) {
        return await this.essaludService.registerAppointment(documentNumber, body.idEspecialidad);
    }

    @Delete('/cita/:id')
    async deleteAppointment(
        @Headers('x-num-documento') documentNumber: string,
        @Param('id', ParseIntPipe) appointmentId: number,
    ) {
        return await this.essaludService.deleteAppointment(documentNumber, appointmentId);
    }
}

