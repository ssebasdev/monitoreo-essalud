import { Injectable } from '@nestjs/common';
import { FetchCitaEssaludDto } from './dto/fetch-cita-essalud.dto.js';


export interface ResponseRefreshToken {
  token_type: string;
  expires_in: number;
  scope: string;
  tipo_documento: string;
  numero_documento: string;
  access_token: string;
  refresh_token: string;
  jti: string;
}

export interface ResponseEspecialidades {
  codError: string;
  desError: string;
  vDataItem: {
    dataParmFechaDeseada: {
      codFechaDeseada: string;
      desFechaDeseada: string;
    }
    dataParmServicioHosp: {
      codServicioHosp: string;
      desServicioHosp: string;
      vdataActSubAct: {
        codActSubAct: string;
        desActHosp: string;
        desSubActHosp: string;
      }[];
    }[];
    dataParmTurnoDeseado: {
      codTurnoDeseado: string;
      desTurnoDeseado: string;
    };
  }
}

export interface ResponseCita {
  codError: string;
  desError: string;
  vDataItem: {
    apeNomProf: string;
    codActividad: string;
    codProgAsis: string;
    codRel: string;
    codSubActividad: string;
    consultorio: string;
    fechaCitaProg: string;
    turnoFin: string;
    turnoIni: string;
    vCupoDisp: {
      hora: string;
      nroCupo: number;
    }[];
  }[];
  vDataProfAsis: {
    apeNomProf: string;
    codRel: string;
    desActHosp: string;
    desServHosp: string;
    desSubActHosp: string;
    progServir: number;
  }[];
}


@Injectable()
export class EssaludService {
  private readonly BASE_URL = 'https://api.miconsulta.essalud.gob.pe/api';

  async refreshToken(refreshToken: string) {
    const response = await fetch(`${this.BASE_URL}/retoken`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        refresh_token: refreshToken
      })
    });

    if (!response.ok) {
      return null;
    }

    const data: ResponseRefreshToken = await response.json();

    if (!data) {
      return null;
    }

    return data;

  }

  async getEspecialidades(token: string, centro: string) {
    const response = await fetch(`${this.BASE_URL}/parametroSolicitud`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        codCentro: centro
      })
    });

    if (!response.ok) {
      return null;
    }

    const data: ResponseEspecialidades = await response.json();

    if (!data) {
      return null;
    }

    return data;
  }

  async fetchCita(token: string, fetchCitaDto: FetchCitaEssaludDto) {
    const response = await fetch(`${this.BASE_URL}/programacionDisponible`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        codCentro: fetchCitaDto.codCentro,
        codServicioHosp: fetchCitaDto.codServicioHosp,
        codActSubAct: fetchCitaDto.codActSubAct,
        codTurnoDeseado: fetchCitaDto.codTurnoDeseado
      })
    });

    if (!response.ok) {
      return null;
    }

    const data: ResponseCita = await response.json();

    if (!data) {
      return null;
    }

    return data;
  }

}
