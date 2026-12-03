import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { FetchAppointmentEssaludDto } from './dto/fetch-appointment-essalud.dto.js';
import { Repository } from 'typeorm';
import { CentroSalud } from './entities/essalud-centro.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { EspecialidadEssalud } from './entities/essalud-especialidad.entity.js';
import { PacienteConsulta } from './entities/essalud-consulta.entity.js';


export interface RefreshTokenResponse {
  token_type: string;
  expires_in: number;
  scope: string;
  tipo_documento: string;
  numero_documento: string;
  access_token: string;
  refresh_token: string;
  jti: string;
}

export interface SpecialtiesResponse {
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

export interface AppointmentResponse {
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

  constructor(
    @InjectRepository(CentroSalud)
    private readonly centersRepository: Repository<CentroSalud>,
    @InjectRepository(EspecialidadEssalud)
    private readonly specialtiesRepository: Repository<EspecialidadEssalud>,
    @InjectRepository(PacienteConsulta)
    private readonly appointmentsRepository: Repository<PacienteConsulta>
  ) { }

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

    const data: RefreshTokenResponse = await response.json();

    if (!data) {
      return null;
    }

    return data;

  }

  async getSpecialties(token: string, centerCode: string) {
    const response = await fetch(`${this.BASE_URL}/parametroSolicitud`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        codCentro: centerCode
      })
    });

    if (!response.ok) {
      return null;
    }

    const data: SpecialtiesResponse = await response.json();

    if (!data) {
      return null;
    }

    return data;
  }

  async fetchAppointment(token: string, appointmentRequest: FetchAppointmentEssaludDto) {
    const response = await fetch(`${this.BASE_URL}/programacionDisponible`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        codCentro: appointmentRequest.codCentro,
        codServicioHosp: appointmentRequest.codServicioHosp,
        codActSubAct: appointmentRequest.codActSubAct,
        codTurnoDeseado: appointmentRequest.codTurnoDeseado
      })
    });

    if (!response.ok) {
      return null;
    }

    const data: AppointmentResponse = await response.json();

    if (!data) {
      return null;
    }

    return data;
  }


  // APPOINTMENT MONITORING

  async getSpecialtiesByCenter(token: string, centerCode: string) {
    const centerExists = await this.centersRepository.findOneBy({ codCentro: centerCode });
    if (!centerExists) {
      const specialties = await this.getSpecialties(token, centerCode);
      if (specialties && specialties.codError === '0') {
        const centerToInsert = this.centersRepository.create({ codCentro: centerCode });
        const center = await this.centersRepository.save(centerToInsert);
        for (const service of specialties.vDataItem.dataParmServicioHosp) {
          const specialtyToInsert = this.specialtiesRepository.create({
            nombre: service.desServicioHosp,
            codServicioHosp: service.codServicioHosp,
            codActSubAct: service.vdataActSubAct.find((activity) => activity.desSubActHosp != 'TELECONSULTA')?.codActSubAct,
            centro: { id: center.id }
          })
          await this.specialtiesRepository.save(specialtyToInsert);
        }
      }
    }

    return await this.specialtiesRepository.find({
      relations: {
        centro: true
      },
      where: {
        centro: {
          codCentro: centerCode
        }
      }
    })
  }


  async getAppointmentsByDocument(documentNumber: string) {
    return await this.appointmentsRepository.findBy({
      paciente: { numeroDocumento: documentNumber }
    })
  }

  async registerAppointment(documentNumber: string, specialtyId: number) {
    const specialty = await this.getSpecialtyById(specialtyId);

    const appointmentExists = await this.appointmentsRepository.findOneBy({ especialidad: { id: specialtyId }, paciente: { numeroDocumento: documentNumber } });

    if (appointmentExists) {
      throw new ConflictException(`Ya existe una solicitud para la especialidad ${specialtyId}.`);
    }

    const appointment = this.appointmentsRepository.create({
      especialidad: { id: specialty.id },
      paciente: { numeroDocumento: documentNumber },
      codServicioHosp: specialty.codServicioHosp,
      codActSubAct: specialty.codActSubAct,
      codTurnoDeseado: '0',
      activo: true
    });

    return await this.appointmentsRepository.save(appointment);
  }

  async deleteAppointment(documentNumber: string, appointmentId: number) {
    const appointment = await this.appointmentsRepository.findOneBy({ id: appointmentId, paciente: { numeroDocumento: documentNumber } });

    if (!appointment) {
      throw new NotFoundException('Solicitud no encontrada.');
    }

    return await this.appointmentsRepository.remove(appointment);
  }

  async getSpecialtyById(specialtyId: number) {
    const specialty = await this.specialtiesRepository.findOneBy({ id: specialtyId });
    if (!specialty) {
      throw new NotFoundException(`Especialidad ${specialtyId} no encontrada.`);
    }
    return specialty;
  };

}
