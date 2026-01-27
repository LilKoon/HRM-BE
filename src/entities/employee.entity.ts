import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from "typeorm";
import { User } from "./user.entity";
import { Role } from "./role.entity";

@Entity()
export class Employee {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    department: string;

    @Column("decimal", { precision: 10, scale: 2 })
    salary: number;

    @Column({ type: 'date' })
    hireDate: Date;

    @OneToOne(() => User, (user) => user.employee)
    @JoinColumn()
    user: User;

}