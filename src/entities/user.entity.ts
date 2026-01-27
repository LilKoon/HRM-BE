import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { UserProfile } from "./userProfile.entity";
import { Employee } from "./employee.entity";
import { UserRoleEntity } from "./userRole.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ default: 'active' })
    status: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt: Date;

    @OneToOne(() => UserProfile, (profile) => profile.user, { cascade: true })
    @JoinColumn()
    userProfile: UserProfile;

    @OneToOne(() => Employee, (employee) => employee.user, { cascade: true })
    @JoinColumn()
    employee: Employee;

    @OneToMany(() => UserRoleEntity, (userRoleEntity) => userRoleEntity.user, { cascade: true })
    userRoleEntity: UserRoleEntity[];
}