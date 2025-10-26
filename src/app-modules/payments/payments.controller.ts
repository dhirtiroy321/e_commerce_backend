import { Body, Controller, Delete, Get, Post, Put, Query, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { RestrictUsersGuard } from 'src/shared/guards/restrictors/restrict-users/restrict-users.guard';
import { GetPaymentsDTO } from './dtos/get-payments.dto/get-payments.dto';
import { CreatePaymentDTO } from './dtos/create-payment.dto/create-payment.dto';
import { UpdatePaymentDTO } from './dtos/update-payment.dto/update-payment.dto';
import { ParseMongoIdPipe } from 'src/shared/pipes/parse-mongo-id/parse-mongo-id.pipe';

@Controller('payments')
export class PaymentsController {

    constructor(private readonly paymentService: PaymentsService) { }

    @Get()
    @UseGuards(RestrictUsersGuard)
    async getPayments(@Query() getPaymentsDTO: GetPaymentsDTO) {
        return await this.paymentService.get(getPaymentsDTO);
    }

    @Post()
    @UseGuards()
    async createPayment(@Body() createPaymentDTO: CreatePaymentDTO) {
        return await this.paymentService.create(createPaymentDTO);
    }

    @Put()
    @UseGuards()
    async updatePayment(@Body() updatePaymentDTO: UpdatePaymentDTO) {
        return await this.paymentService.update(updatePaymentDTO);
    }

    @Delete()
    @UseGuards()
    async deleteUser(@Body('paymentId', ParseMongoIdPipe) paymentId: string) {
        return await this.paymentService.delete(paymentId);
    }
}
