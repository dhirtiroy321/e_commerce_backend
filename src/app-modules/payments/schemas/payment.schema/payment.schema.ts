import mongoose, { Schema } from "mongoose";

export const PaymentSchema = new Schema({
    __v: { type: Number, select: false },

    orderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    razorpayOrderId: {
        type: String,
        required: true
    },
    razorpayPaymentId: {
        type: String
    },
    razorpaySignature: {
        type: String
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    currency: {
        type: String,
        default: 'INR'
    },
    status: {
        type: String,
        enum: ['created', 'authorized', 'captured', 'refunded', 'failed'],
        default: 'created'
    },
    paymentMethod: {
        type: String,
        default: 'razorpay'
    },
    receipt: {
        type: String
    },
    notes: {
        type: Map,
        of: String
    },
    refunds: [{
        razorpayRefundId: String,
        amount: Number,
        reason: String,
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],

    timestamp: {
        createdAt: { type: Number, default: Date.now },
        updatedAt: { type: Number, default: Date.now },
    },
});