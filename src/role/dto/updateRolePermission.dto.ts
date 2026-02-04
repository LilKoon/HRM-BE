import { ApiProperty } from "@nestjs/swagger";
import { IS_ARRAY, IsArray, isArray, IsNumber } from "class-validator";

export class UpdateRolePermissionDto {
    @IsNumber()
    @ApiProperty({ description: 'Nhap role id', example: '2' })
    roleID: number;
    @IsArray()
    @ApiProperty({ description: 'Nhap permission cho role id do', example: '[create.user,manage.user]' })
    permissions: string[];
}
