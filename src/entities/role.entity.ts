import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { UserRoleEntity } from "./userRole.entity";

@Entity()
export class Role {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nameRole: string;

    @Column({ type: "json" })
    permissions: string[];

    @OneToMany(() => UserRoleEntity, (userRoleEntity) => userRoleEntity.role)
    userRoleEntity: UserRoleEntity[];
}