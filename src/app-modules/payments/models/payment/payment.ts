import { Document } from "mongoose";

export class Payment extends Document {
    paymentId: string;

    orderId: string;

    userId: string;

    razorpayOrderId: string;

    razorpayPaymentId: string;

    razorpaySignature: string;

    amount: number;

    currency: string;

    status: string;

    paymentMethod: string;

    receipt: string;

    notes: string;

    refunds: string;

    timestamp: { createdAt: number; updatedAt: number };

}
