import { Transform } from "class-transformer";
import { IsMongoId, IsNumber, IsOptional, IsString } from "class-validator";

export class GetPaymentsDTO {

    @IsMongoId()
    @IsOptional()
    paymentId: string;


    @IsMongoId()
    @IsOptional()
    paymentIds: string;

    @IsMongoId()
    @IsOptional()
    orderId: string;

    @IsMongoId()
    @IsOptional()
    userId: string;

    @IsMongoId()
    @IsOptional()
    razorpayOrderId: string;

    @IsMongoId()
    @IsOptional()
    razorpayPaymentId: string;

    @IsMongoId()
    @IsOptional()
    razorpaySignature: string;

    @IsNumber()
    @IsOptional()
    amount: number;

    @IsOptional()
    @IsString()
    currency: string;

    @IsOptional()
    @IsString()
    status: string;

    @IsOptional()
    @IsString()
    paymentMethod: string;

    @IsOptional()
    @IsString()
    receipt: string;

    @IsOptional()
    @IsString()
    notes: string;

    @IsOptional()
    @IsString()
    refunds: string;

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
