import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from 'src/commons/decorators/permission.decorator';
import { UserRoleEntity } from 'src/entities/userRole.entity';


@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        // @InjectRepository(User)
        // private readonly userRepository: Repository<User>,
        @InjectRepository(UserRoleEntity)
        private readonly userRolesRepository: Repository<UserRoleEntity>,
        private readonly reflector: Reflector,
        private readonly jwtService: JwtService
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('No token provided');
        }

        try {
            const payload = await this.jwtService.verifyAsync(token, {
                secret: 'TEST',
            });

            request['user'] = payload;
            request['id'] = payload.userID;

            const requiredPermissions = this.reflector.getAllAndOverride<string[]>(PERMISSIONS_KEY, [
                context.getHandler(),
                context.getClass(),
            ]);

            if (!requiredPermissions || !requiredPermissions.length) {
                return true;
            }

            const userRoles = await this.userRolesRepository.find({
                where: { userId: payload.userID },
                relations: ['role'],
            })
            console.log(userRoles)
            console.log(requiredPermissions)

            let hasPermission = false;
            let userRoleWithPermission: string[] = [];

            for (const userRoleItem of userRoles) {
                const role = userRoleItem.role;
                if (role && Array.isArray(role.permissions)) {
                    for (const roleItem of role.permissions)
                        userRoleWithPermission.push(roleItem)
                }
            }

            for (const required of requiredPermissions) {
                if (userRoleWithPermission.includes(required)) {
                    hasPermission = true;
                    break;
                }
            }
            if (hasPermission) { return true; }
            throw new UnauthorizedException('No permission required');



        } catch (error) {
            console.error('Auth Guard Error:', error);
            if (error instanceof ForbiddenException) {
                throw error;
            }
            throw new UnauthorizedException('Invalid Token or Server Error');
        }
    }

    private extractTokenFromHeader(request: any): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}