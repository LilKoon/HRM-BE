import { IsString, IsIn, IsOptional } from 'class-validator';
import { PaginationDto } from './pagination.dto';

export class SortUserDto extends PaginationDto {
    @IsString()
    field: string;

    @IsOptional()
    @IsIn(['ASC', 'DESC', 'asc', 'desc'])
    order: string = 'DESC';
}