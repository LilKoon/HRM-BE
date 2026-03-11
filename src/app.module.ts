import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Role } from './entities/role.entity';
import { UserProfile } from './entities/userProfile.entity';
import { UserRoleEntity } from './entities/userRole.entity';
import { Employee } from './entities/employee.entity';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { ManagerModule } from './manager/manager.module';
import { RoleModule } from './role/role.module';
import { Department } from './entities/department.entity';
import { EmployeeOrganizationHistory } from './entities/employeeOrganizationHistory.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([UserRoleEntity]),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'rootpassword',
      database: 'HRM',
      entities: [User, Role, UserProfile, UserRoleEntity, Employee, Department, EmployeeOrganizationHistory],
      synchronize: true,
    }),
    AuthModule, UserModule, ManagerModule, RoleModule],

  controllers: [AppController,],
  providers: [AppService],
})
export class AppModule { }
