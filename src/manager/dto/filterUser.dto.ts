// filter-user.dto.ts
import { ApiPropertyOptional } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsIn, IsInt, IsOptional, IsString, Min } from "class-validator";

export class FilterUserDto {
    @ApiPropertyOptional({
        description: 'Số trang hiện tại',
        type: Number,
        default: 1,
        minimum: 1,
        example: 1
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    page: number = 1;

    @ApiPropertyOptional({
        description: 'Số lượng user mỗi trang',
        type: Number,
        default: 5,
        minimum: 1,
        example: 5
    })
    @IsOptional()
    @Type(() => Number)
    @IsInt()
    @Min(1)
    limit: number = 5;

    @ApiPropertyOptional({
        description: 'Từ khóa tìm kiếm (Tên, Email...)',
        type: String,
        required: false,
        example: 'Nguyen Van A'
    })
    @IsOptional()
    @IsString()
    keyword?: string;

    @ApiPropertyOptional({
        description: 'Tên cột muốn sắp xếp',
        type: String,
        default: 'createdAt',
        example: 'createdAt'
    })
    @IsOptional()
    @IsString()
    field: string = 'createdAt';

    @ApiPropertyOptional({
        description: 'Thứ tự sắp xếp (Tăng dần/Giảm dần)',
        enum: ['ASC', 'DESC', 'asc', 'desc'],
        default: 'DESC',
        example: 'DESC'
    })
    @IsOptional()
    @IsIn(['ASC', 'DESC', 'asc', 'desc'])
    order: 'ASC' | 'DESC' | 'asc' | 'desc' = 'DESC';
}