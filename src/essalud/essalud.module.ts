import { Module } from '@nestjs/common';
import { EssaludService } from './essalud.service.js';
import { TasksModule } from './tasks/tasks.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PacienteToken } from './entities/essalud-token.entity.js';
import { PacienteNotificacion } from './entities/essalud-notificacion.entity.js';
import { PacienteConsulta } from './entities/essalud-consulta.entity.js';
import { EssaludController } from './essalud.controller.js';
import { CentroSalud } from './entities/essalud-centro.entity.js';
import { EspecialidadEssalud } from './entities/essalud-especialidad.entity.js';

@Module({
  imports: [
    TasksModule,
    TypeOrmModule.forFeature(
      [PacienteToken, PacienteConsulta, PacienteNotificacion, CentroSalud, EspecialidadEssalud]
    )
  ],
  providers: [EssaludService],
  controllers: [EssaludController]
})
export class EssaludModule { }
