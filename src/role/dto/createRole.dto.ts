import { ApiProperty } from "@nestjs/swagger";
import { IS_ARRAY, IsArray, isArray, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateRoleDto {
    @IsNumber()
    @ApiProperty({ description: 'Nhap role id', example: '2' })
    id: number;

    @IsString()
    @ApiProperty({ description: 'Nhap name role', example: 'admin, manager, user, hr, ....' })
    nameRole: string;

    @IsOptional()
    @IsArray()
    @ApiProperty({ description: 'Nhap permission cho role id do', example: '[create.user,manage.user]' })
    permissions: string[];


}
