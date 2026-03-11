import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, ManyToOne } from "typeorm";
import { User } from "./user.entity";
import { Role } from "./role.entity";
import { Department } from "./department.entity";

@Entity()
export class Employee {
    @PrimaryGeneratedColumn()
    id: number;

    @Column("decimal", { precision: 10, scale: 2 })
    salary: number;

    @Column({ type: 'date' })
    hireDate: Date;

    @OneToOne(() => User, (user) => user.employee)
    @JoinColumn()
    user: User;

    @ManyToOne(() => Department, (department) => department.employee)
    @JoinColumn()
    department: Department;

}