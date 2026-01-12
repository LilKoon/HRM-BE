import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, JoinColumn } from "typeorm";
import { UserProfile } from "./userProfile-entite";
import { Employee } from "./Employee-entitie";
import { Role } from "./role-entitie";
import { Position } from "./position-entitie";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    userId: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column()
    position: string;

    @Column({ default: 'active' })
    status: string;

    @CreateDateColumn()
    createAt: Date;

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

    @OneToOne(() => Position, (positionUser) => positionUser.user, { cascade: true })
    @JoinColumn()
    positionUser: Position;
}