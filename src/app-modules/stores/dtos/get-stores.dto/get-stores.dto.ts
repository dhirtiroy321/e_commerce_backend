import { Transform } from "class-transformer";
import { IsMongoId, IsNumber, IsOptional, IsString } from "class-validator";

export class GetStoresDTO {
    @IsMongoId()
    @IsOptional()
    storeId: string;

    @IsMongoId()
    @IsOptional()
    storeIds: string;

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

    @IsOptional()
    @IsNumber()
    @Transform(({ value }) => parseInt(value))
    limit: number;

    @IsOptional()
    @IsNumber()
    @Transform(({ value }) => parseInt(value))
    page: number;

    @IsOptional()
    @IsString()
    fields: string;

    @IsOptional()
    @IsString()
    sort: string;

    @IsOptional()
    @IsString()
    search: string;

    @IsOptional()
    @IsString()
    populate: string;
}
