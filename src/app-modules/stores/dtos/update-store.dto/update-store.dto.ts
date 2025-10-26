import { IsOptional, IsString } from "class-validator";

export class UpdateStoreDTO {

    @IsString()
    @IsOptional()
    name: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    owner?: string;

    // @IsString()
    // @IsOptional()
    // emailValue: string;

    @IsString()
    @IsOptional()
    address?: string;
}
