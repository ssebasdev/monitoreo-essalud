import { Injectable, Logger } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { Cron, CronExpression } from '@nestjs/schedule';
import { EssaludService } from '../essalud.service.js';
import { TelegramService } from '../../telegram/telegram.service.js';
import * as jose from 'jose';

@Injectable()
export class TasksService {
    constructor(
        private readonly essaludService: EssaludService,
        private readonly datasource: DataSource,
        private readonly telegramService: TelegramService
    ) { }

    private readonly logger = new Logger(TasksService.name);
    /*
    @Cron(CronExpression.EVERY_5_MINUTES)
    async handleCronEveryMinute() {
        this.logger.log('Executing cron job every 5 minutes');
        const pacientes = await this.datasource.query(`SELECT * FROM "pacientes-token";`);

        for (const paciente of pacientes) {

            const now = Math.floor(Date.now() / 1000);
            const jwt = jose.decodeJwt(paciente.accessToken);

            if (jwt.exp && jwt.exp < now) {
                let intentos = 0;

                do {
                    const token = await this.essaludService.refreshToken(paciente.refreshToken);

                    if (token) {
                        this.logger.log(`Token refresh para paciente ${token.numero_documento}`);
                        await this.datasource.query(`UPDATE "pacientes-token" SET "accessToken" = ?, "refreshToken" = ? WHERE "numeroDocumento" = ?`, [token.access_token, token.refresh_token, token.numero_documento]);
                        break;
                    } else {
                        intentos++;
                        if (intentos >= 3) {
                            this.logger.log(`No se pudo renovar el token para el paciente ${paciente.numeroDocumento}`);
                            await this.datasource.query(`UPDATE "pacientes-token" SET "activo" = false WHERE "numeroDocumento" = ?`, [paciente.numeroDocumento]);
                            return;
                        }
                    }
                } while (intentos < 3);
            }

            const consultas = await this.datasource.query(`SELECT * FROM "solicitudes-consulta" sc WHERE sc.numeroDocumento = ? AND sc.activo = true;`, [paciente.numeroDocumento]);
            const chats = await this.datasource.query(`SELECT * FROM "pacientes-notificaciones" pn WHERE pn.numeroDocumento = ?;`, [paciente.numeroDocumento]);

            for (const consulta of consultas) {
                const result = await this.essaludService.fetchAppointment(paciente.accessToken, {
                    codCentro: paciente.codCentro,
                    codServicioHosp: consulta.codServicioHosp,
                    codActSubAct: consulta.codActSubAct,
                    codTurnoDeseado: consulta.codTurnoDeseado
                })

                if (result && result.codError == '0') {
                    let detalleCita = {} as Record<string, { fecha: string[] }>;

                    for (const item of result.vDataItem) {
                        if (item.apeNomProf in detalleCita) {
                            detalleCita[item.apeNomProf].fecha.push(item.fechaCitaProg);
                        } else {
                            detalleCita[item.apeNomProf] = {
                                fecha: [item.fechaCitaProg]
                            };
                        }
                    }

                    for (const chat of chats) {
                        for (const key of Object.keys(detalleCita)) {
                            let message = `Especealidad: ${result.vDataProfAsis[0].desServHosp}\nMedico: ${key}\nFechas: ${detalleCita[key].fecha.join(', ')}`;
                            await this.telegramService.enviarMensaje(chat.chatId, message);
                        }
                    }

                    await this.datasource.query(`UPDATE "solicitudes-consulta" SET "activo" = ? WHERE "id" = ?`, [false, consulta.id]);
                    this.logger.log(`Consulta ${consulta.id} para paciente ${paciente.numeroDocumento} desactivada`);

                }
            }
        }
    }
        */
}
