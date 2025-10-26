import { IsMongoId, IsNumber, IsOptional, IsString } from "class-validator";

export class CreatePaymentDTO {
    @IsMongoId()
    orderId: string;

    @IsMongoId()
    userId: string;

    @IsNumber()
    amount: number;

    @IsString()
    @IsOptional()
    currency?: string;

    @IsString()
    @IsOptional()
    receipt?: string;

    @IsString()
    @IsOptional()
    notes?: string;
}
