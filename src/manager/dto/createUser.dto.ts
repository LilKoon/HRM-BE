import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({ description: "Dien Ten", example: "Minh" })
    firstName: string;
    @ApiProperty({ description: "Dien Ho", example: "Ngo" })
    lastName: string;
}