import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
    Index
} from "typeorm";
import { Employee } from "./employee.entity";
import { Department } from "./department.entity";

export enum OrganizationChangeType {
    JOIN = "JOIN",
    TRANSFER = "TRANSFER",
    PROMOTION = "PROMOTION",
    DEMOTION = "DEMOTION"
}

@Entity({ name: "employee_organization_history" })
@Index(["employeeId", "effectiveTo"])
export class EmployeeOrganizationHistory {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    employeeId: number;

    @Column()
    departmentId: number;

    // @Column({ nullable: true })
    // managerId: number | null;

    @ManyToOne(() => Employee, { onDelete: "RESTRICT" })
    @JoinColumn({ name: "employeeId" })
    employee: Employee;

    @ManyToOne(() => Department, { onDelete: "RESTRICT" })
    @JoinColumn({ name: "departmentId" })
    department: Department;

    // @ManyToOne(() => Employee, { nullable: true })
    // @JoinColumn({ name: "managerId" })
    // manager: Employee | null;

    @Column({ type: "date" })
    effectiveFrom: Date;

    // @Column({ type: "date", nullable: true })
    // effectiveTo: Date | null;

    @Column({
        type: "enum",
        enum: OrganizationChangeType
    })
    changeType: OrganizationChangeType;

    @Column({ type: "varchar", length: 255, nullable: true })
    note: string | null;

    @CreateDateColumn()
    createdAt: Date;
}
