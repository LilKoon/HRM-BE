import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from "typeorm";
import { User } from "./user-entitie";
import { Employee } from "./Employee-entitie";

@Entity()
export class Position {
    @PrimaryGeneratedColumn()
    positionId: number;

    @Column()
    namePosition: string;

    @OneToOne(() => User, (user) => user.position)
    @JoinColumn()
    user: User;

}