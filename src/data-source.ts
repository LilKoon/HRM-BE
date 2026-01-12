import { DataSource } from "typeorm"
import { User } from "./entities/user-entitie"
import { UserProfile } from "./entities/userProfile-entite"
import { Employee } from "./entities/Employee-entitie"
import { Role } from "./entities/role-entitie"
import { Position } from "./entities/position-entitie"

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "rootpassword",
    database: "HRM",
    synchronize: true,
    logging: true,
    entities: [User, UserProfile, Employee, Role, Position],

})



