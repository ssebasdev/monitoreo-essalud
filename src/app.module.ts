import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ScheduleModule } from '@nestjs/schedule';
import { EssaludModule } from './essalud/essalud.module.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TelegramService } from './telegram/telegram.service.js';
import { ConfigModule } from '@nestjs/config';
import appConfig from './app.config.js';
import { CustomMiddleware } from './common/middlewares/custom/custom.middleware.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
    }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'sqljs',
      location: 'essalud.db',
      synchronize: true,
      autoSave: true,
      autoLoadEntities: true,
    }),
    EssaludModule,
  ],
  controllers: [AppController],
  providers: [AppService, TelegramService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CustomMiddleware).forRoutes('*');
  }
}
