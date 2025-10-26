import { forwardRef, Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { MongooseModule } from '@nestjs/mongoose';
import { PaymentSchema } from './schemas/payment.schema/payment.schema';
import { SharedModule } from 'src/shared/shared.module';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    MongooseModule.forFeatureAsync([
      {
        name: 'Payments',
        useFactory: () => {
          // PaymentSchema.index({ userId: 1 }, { unique: true });
          PaymentSchema.index({ name: 'text' });

          PaymentSchema.set('toJSON', {
            getters: true,
            transform: (doc, ret, options) => {
              ret.storeId = ret._id;
              delete ret._id;
              delete ret.id;
              delete ret.__v;
            },
          });

          return PaymentSchema;
        },
      },
    ]),

    forwardRef(() => SharedModule),
    forwardRef(() => UsersModule),
  ],


  controllers: [PaymentsController],
  providers: [PaymentsService],
  exports: [PaymentsService],
})
export class PaymentsModule { }
