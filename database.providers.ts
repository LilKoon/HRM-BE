import { Employee } from 'src/entities/employee.entity';
import { Role } from 'src/entities/role.entity';
import { User } from 'src/entities/user.entity';
import { UserProfile } from 'src/entities/userProfile.entity';
import { UserRoleEntity } from 'src/entities/userRole.entity';
import { DataSource } from 'typeorm';

export const databaseProviders = [
    {
        provide: 'DATA_SOURCE',
        useFactory: async () => {
            const dataSource = new DataSource({
                type: 'mysql',
                host: 'localhost',
                port: 3306,
                username: 'root',
                password: 'rootpassword',
                database: 'HRM',
                entities: [User, Role, UserProfile, UserRoleEntity, Employee],
                synchronize: true,
            });

            return dataSource.initialize();
        },
    },
];