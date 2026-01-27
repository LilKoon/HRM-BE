import { Injectable, CanActivate, ExecutionContext, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { PERMISSIONS } from 'src/commons/constant/permission.constant';
import { User } from 'src/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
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

            const user = await this.userRepository.findOne({
                where: { id: payload.userID },
                relations: ['userRoleEntity', 'userRoleEntity.role'],
            });

            if (!user) {
                throw new UnauthorizedException('User not found');
            }

            if (!user.userRoleEntity || user.userRoleEntity.length === 0) {
                throw new ForbiddenException('Forbidden: No roles assigned');
            }

            const userPermissions: string[] = [];
            for (const item of user.userRoleEntity) {
                if (item.role && item.role.permission) {
                    userPermissions.push(item.role.permission);
                }
            }


            const requiredPermission = PERMISSIONS.find((p) => {
                if (p.method !== request.method) return false;
                if (p.path === request.path) return true;
                const pathRegexPattern = "^" + p.path.replace(/:[a-zA-Z0-9_]+/g, "[^/]+") + "$";
                const pathRegex = new RegExp(pathRegexPattern);
                return pathRegex.test(request.path);
            });


            if (!requiredPermission) {
                throw new ForbiddenException('Resource is private and permission is not defined');
            }

            if (userPermissions.includes(requiredPermission.permissions)) {
                return true;
            } else {
                throw new ForbiddenException('Permission Required: Access Denied');
            }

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