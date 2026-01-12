import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from "typeorm";
import { User } from "./user-entitie";
import { Employee } from "./Employee-entitie";

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    roleId: number;

    @Column()
    nameRole: string;

    @OneToOne(() => Employee, (employee) => employee.role)
    @JoinColumn()
    employee: Employee;
}





//