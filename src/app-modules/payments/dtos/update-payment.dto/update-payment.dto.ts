import { IsMongoId, IsNumber, IsOptional, IsString } from "class-validator";

export class UpdatePaymentDTO {
    @IsMongoId()
    @IsOptional()
    orderId: string;

    @IsMongoId()
    userId: string;

    @IsMongoId()
    razorpayOrderId: string;

    @IsMongoId()
    razorpayPaymentId: string;

    @IsString()
    @IsOptional()
    razorpaySignature: string;

    @IsNumber()
    @IsOptional()
    amount: number;

    @IsString()
    @IsOptional()
    currency: string;

    @IsString()
    @IsOptional()
    status: string;

    @IsString()
    @IsOptional()
    paymentMethod: string;

    @IsString()
    @IsOptional()
    receipt: string;

    @IsString()
    @IsOptional()
    notes: string;

    @IsString()
    @IsOptional()
    refunds: string;
}
