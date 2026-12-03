import { ForbiddenException, Injectable, NestMiddleware } from '@nestjs/common';
import { Request } from 'express';
import { DataSource } from 'typeorm';


@Injectable()
export class CustomMiddleware implements NestMiddleware {
  constructor(
    private readonly dataSource: DataSource
  ) { }
  async use(req: Request, res: any, next: () => void) {


    const document = req.headers['x-num-documento'];
    if (!document) {
      throw new ForbiddenException('No se proporcionó el número de documento en los encabezados de la solicitud.');
    }

    const result = await this.dataSource.query(`SELECT * FROM 'pacientes-token' WHERE numeroDocumento = ?`, [document]);

    if (!result.length) {
      throw new ForbiddenException('Usuario no autorizado.');
    }

    const user = result[0];
    req.headers['authorization'] = user.accessToken;
    req.headers['x-cod-centro'] = user.codCentro;

    next();
  }
}
