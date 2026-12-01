import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from "typeorm";

@Entity('pacientes-token')
export class PacienteToken {

    @PrimaryColumn({ type: 'nvarchar', length: 10 })
    numeroDocumento: string;

    @Column({ type: 'nvarchar', length: 1 })
    tipoDocumento: string;

    @Column({ type: 'nvarchar', length: 3 })
    codCentro: string;

    @Column({ type: 'text' })
    accessToken: string;

    @Column({ type: 'text' })
    refreshToken: string;

    @Column({ type: 'boolean', default: true })
    activo: boolean;
};