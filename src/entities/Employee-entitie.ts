import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from "typeorm";
import { User } from "./user-entitie";
import { Position } from "./position-entitie";
import { Role } from "./role-entitie";

@Entity()
export class Employee {
    @PrimaryGeneratedColumn()
    employeeId: number;

    @Column()
    department: string;

    @Column({ nullable: true })
    roleId: number;

    @Column("decimal", { precision: 10, scale: 2 })
    salary: number;

    @Column({ type: 'date' })
    hireDate: Date;

    @OneToOne(() => User, (user) => user.employee)
    @JoinColumn()
    user: User;

    @OneToOne(() => Role, (role) => role.employee, { cascade: true })
    @JoinColumn()
    role: Role;
}