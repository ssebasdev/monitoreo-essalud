import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('centro-essalud')
export class CentroSalud {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'nvarchar', length: 4, nullable: false })
    codCentro: string;
}