import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./user.entity";
import { Role } from "./role.entity";

@Entity()
export class UserRoleEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    userId: number;

    @Column()
    roleId: number;

    @ManyToOne(() => User, (user) => user.userRoleEntity)
    @JoinColumn({ name: 'userId' })
    user: User;

    @ManyToOne(() => Role, (role) => role.userRoleEntity)
    @JoinColumn({ name: 'roleId' })
    role: Role;
}