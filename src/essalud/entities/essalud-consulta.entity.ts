import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { PacienteToken } from "./essalud-token.entity.js";
import { EspecialidadEssalud } from "./essalud-especialidad.entity.js";

@Entity('solicitudes-consulta')
export class PacienteConsulta {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => PacienteToken)
    @JoinColumn({ name: 'numeroDocumento', referencedColumnName: 'numeroDocumento' })
    paciente: PacienteToken;

    @ManyToOne(() => EspecialidadEssalud)
    @JoinColumn({ name: 'id_especialidad' })
    especialidad: EspecialidadEssalud;

    @Column({ type: 'varchar', length: 10 })
    codServicioHosp: string;

    @Column({ type: 'varchar', length: 10 })
    codActSubAct: string;

    @Column({ type: 'nvarchar', length: 1, enum: ['0', '1', '2'] })
    codTurnoDeseado: string;

    @Column({ type: 'boolean', default: true })
    activo: boolean;
};