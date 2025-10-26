import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Payment } from './models/payment/payment';
import { HelperService } from 'src/shared/helpers/helper/helper.service';
import { ErrorConstant } from 'src/constants/error';
import { ConfigService } from '@nestjs/config';
// import Razorpay from 'razorpay';
const Razorpay = require('razorpay');

@Injectable()
export class PaymentsService {
    // private razorpay: Razorpay;
    private razorpay: any;


    constructor(
        @InjectModel('Payments')
        private readonly paymentModel: Model<Payment>,
        private readonly helperService: HelperService,
        private readonly configService: ConfigService,
    ) {
        const appConfig = this.configService.get('app');

        this.razorpay = new Razorpay({
            // key_id: this.configService.get('razorpay.key_id'),
            // key_secret: this.configService.get('razorpay.key_secret'),
            key_id: appConfig.razorpayKeyId,
            key_secret: appConfig.razorpayKeySecret,
        });
    }

    async get(query?: { [key: string]: any }) {
        let readQuery: { [key: string]: any } = {};

        if (query.paymentId) {
            readQuery._id = query.paymentId;
        }

        if (query.paymentIds) {
            readQuery._id = { $in: query.paymentIds.split(',') };
        }

        if (query.orderId) {
            readQuery.orderId = query.orderId;
        }

        if (query.userId) {
            readQuery.userId = query.userId;
        }

        if (query.razorpayOrderId) {
            readQuery.razorpayOrderId = query.razorpayOrderId;
        }

        if (query.razorpayPaymentId) {
            readQuery.razorpayPaymentId = query.razorpayPaymentId;
        }

        if (query.razorpaySignature) {
            readQuery.razorpaySignature = query.razorpaySignature;
        }

        if (query.amount) {
            readQuery.amount = query.amount;
        }

        if (query.currency) {
            readQuery.currency = query.currency;
        }

        if (query.status) {
            readQuery.status = query.status;
        }

        if (query.paymentMethod) {
            readQuery.paymentMethod = query.paymentMethod;
        }

        if (query.receipt) {
            readQuery.receipt = query.receipt;
        }

        if (query.refunds) {
            readQuery.refunds = query.refunds;
        }


        if (query.search) {
            readQuery['$text'] = { $search: query.search };
        }

        readQuery.sort = { 'timestamp.createdAt': -1 };
        if (query.sort) {
            switch (query.sort) {
                case 'mrc': {
                    readQuery.sort = { 'timestamp.createdAt': -1 };
                    break;
                }

                case 'mru': {
                    readQuery.sort = { 'timestamp.updatedAt': -1 };
                    break;
                }

                case 'namea': {
                    readQuery.sort = { name: 1 };
                    break;
                }

                case 'named': {
                    readQuery.sort = { name: -1 };
                    break;
                }
            }
        }

        query.sort = readQuery.sort;
        delete readQuery.sort;

        let limit: number = !isNaN(query.limit)
            ? query.limit === -1
                ? 0
                : query.limit
            : 20;

        let page: number = !isNaN(query.page) ? query.page : 1;
        let skip = (page - 1) * limit;

        query.fields = query.fields
            ? query.fields
                .split(',')
                .reduce((a: any, b: any) => ((a[b] = true), a), {})
            : {};

        let payments = await this.paymentModel
            .find(readQuery)
            .select(query.fields)
            .limit(limit)
            .sort(query.sort)
            .skip(skip)
            .exec();

        let totalCount = await this.paymentModel.countDocuments(readQuery);

        return {
            totalCount,
            currentCount: payments.length,
            payments: (payments.length && payments) || null,
        };
    }

    async create(paymentDto: any) {
        try {
            const notes = typeof paymentDto.notes === 'string'
                ? { description: paymentDto.notes }
                : paymentDto.notes || {};

            // 1️⃣ Create order in Razorpay
            const razorpayOrder = await this.razorpay.orders.create({
                amount: paymentDto.amount * 100, // amount in paise
                currency: paymentDto.currency || 'INR',
                receipt: paymentDto.receipt || `rcpt_${Date.now()}`,
                notes: notes,
            });

            // 2️⃣ Create a payment entry in MongoDB
            const newPayment = new this.paymentModel({
                orderId: paymentDto.orderId,
                userId: paymentDto.userId,
                razorpayOrderId: razorpayOrder.id,
                // amount: razorpayOrder.amount / 100,
                amount: Number(razorpayOrder.amount) / 100,
                currency: razorpayOrder.currency,
                status: razorpayOrder.status,
                receipt: razorpayOrder.receipt,
                notes: razorpayOrder.notes,
            });

            const validationErrors = newPayment.validateSync();
            if (validationErrors) {
                const error =
                    validationErrors.errors[Object.keys(validationErrors.errors)[0]]
                        .message;
                throw new BadRequestException(this.helperService.getDbErr(error));
            }

            // 3️⃣ Save to DB and return order details to frontend
            await newPayment.save();

            return {
                success: true,
                razorpayOrderId: razorpayOrder.id,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                // key_id: this.configService.get('razorpay.key_id'), // send to frontend
                key_id: this.configService.get('app.razorpayKeyId'),
                order: razorpayOrder,
            };
        } catch (e) {
            console.error('Error creating payment:', e);
            throw new BadRequestException({
                error: ErrorConstant.UNKNOWN_ERROR,
                msgVars: {
                    message: e.message,
                },
            });
        }
    }


    async update(payment: { [key: string]: any }) {
        let foundUser = await this.paymentModel
            .findOne({
                _id: payment.paymentId,
            })
            .exec();

        if (!foundUser) {
            throw new BadRequestException({
                error: ErrorConstant.INVALID_FIELD,
                msgVars: {
                    field: 'paymentId',
                },
            });
        }

        if (payment.orderId) {
            foundUser.orderId = payment.orderId;
        }

        if (payment.userId) {
            foundUser.userId = payment.userId;
        }

        if (payment.razorpayOrderId) {
            foundUser.razorpayOrderId = payment.razorpayOrderId;
        }

        if (payment.razorpaySignature) {
            foundUser.razorpaySignature = payment.razorpaySignature;
        }

        if (payment.amount) {
            foundUser.amount = payment.amount;
        }

        if (payment.currency) {
            foundUser.currency = payment.currency;
        }

        if (payment.status) {
            foundUser.status = payment.status;
        }

        if (payment.paymentMethod) {
            foundUser.paymentMethod = payment.paymentMethod;
        }

        if (payment.receipt) {
            foundUser.receipt = payment.receipt;
        }

        if (payment.notes) {
            foundUser.notes = payment.notes;
        }

        if (payment.refunds) {
            foundUser.refunds = payment.refunds;
        }

        foundUser.timestamp.updatedAt = new Date().getTime();

        let validationErrors = foundUser.validateSync();

        if (validationErrors) {
            let error =
                validationErrors.errors[Object.keys(validationErrors.errors)[0]]
                    .message;

            throw new BadRequestException(this.helperService.getDbErr(error));
        }

        return await foundUser.save();
    }

    async delete(paymentId: string) {
        return await this.paymentModel.findOneAndDelete({ _id: paymentId });
    }
}
