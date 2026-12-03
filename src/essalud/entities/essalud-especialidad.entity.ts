import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { CentroSalud } from "./essalud-centro.entity.js";

@Entity('especialidades')
export class EspecialidadEssalud {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 50, nullable: true })
    nombre: string;

    @Column({ type: 'varchar', length: 10 })
    codServicioHosp: string;

    @Column({ type: 'varchar', length: 10 })
    codActSubAct: string;

    @ManyToOne(() => CentroSalud)
    @JoinColumn({ name: 'codCentro' })
    centro: CentroSalud;
}