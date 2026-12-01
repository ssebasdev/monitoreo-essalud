import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";
import { PacienteToken } from "./essalud-token.entity.js";

@Entity('pacientes-notificaciones')
export class PacienteNotificacion {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => PacienteToken)
    @JoinColumn({ name: 'numeroDocumento' })
    paciente: PacienteToken;

    @Column({ type: 'varchar', length: 255 })
    chatId: string;
}