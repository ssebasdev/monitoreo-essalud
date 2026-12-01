import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { EssaludService } from '../essalud.service.js';
import { TelegramService } from '../../telegram/telegram.service.js';

@Module({
  providers: [TasksService, EssaludService, TelegramService],
})
export class TasksModule { }
