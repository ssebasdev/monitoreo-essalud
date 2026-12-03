import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { EssaludService } from '../essalud.service.js';
import { TelegramService } from '../../telegram/telegram.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CentroSalud } from '../entities/essalud-centro.entity.js';
import { EspecialidadEssalud } from '../entities/essalud-especialidad.entity.js';
import { PacienteConsulta } from '../entities/essalud-consulta.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([CentroSalud, EspecialidadEssalud, PacienteConsulta])],
  providers: [TasksService, EssaludService, TelegramService],
})
export class TasksModule { }
