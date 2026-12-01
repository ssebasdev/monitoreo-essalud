import { Module } from '@nestjs/common';
import { EssaludService } from './essalud.service.js';
import { TasksModule } from './tasks/tasks.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacienteToken } from './entities/essalud-token.entity.js';
import { PacienteNotificacion } from './entities/essalud-notificacion.entity.js';
import { PacienteConsulta } from './entities/essalud-consulta.entity.js';

@Module({
  imports: [TasksModule, TypeOrmModule.forFeature([PacienteToken, PacienteConsulta, PacienteNotificacion])],
  providers: [EssaludService]
})
export class EssaludModule { }
