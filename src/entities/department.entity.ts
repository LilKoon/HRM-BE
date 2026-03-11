import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
  Index
} from "typeorm";
import { Employee } from "./employee.entity";

@Entity({ name: "departments" })
@Index(["path"])
export class Department {

  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  name: string;

  @Column({ nullable: true })
  parentId: number | null;

  @ManyToOne(() => Department, d => d.children, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "parentId" })
  parent: Department | null;

  //thiet ke ung dung tinh toan di(parent) --> phongbanveFe phongbanBe

  @OneToMany(() => Department, d => d.parent)
  children: Department[];

  @Column()
  level: number;

  @Column({ length: 255 })
  path: string;

  @Column({ nullable: true })
  headEmployeeId: number | null;

  @ManyToOne(() => Employee, { nullable: true })
  @JoinColumn({ name: "headEmployeeId" })
  head: Employee | null;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Employee, e => e.department)
  employees: Employee[];
}


// const employees = [{ id: 1, name: 'TrungTamSanXuatPhanMem', children:[{id:11, name:'PhongSanXuatPhanMemDth', parentId:1, parent:"TrungTamSanXuatPhanMem", level:1, path: "/1/11/",
//   headEmployeeId: 1, head:'Ngo Cong Minh', isActive:true, employee:[{user01:"1"},{user02:"2"}]}], level:0, path:"/1/",headEmployeeId:"1"
// }]

// employees
// children
