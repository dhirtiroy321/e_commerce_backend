import { forwardRef, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { StoreSchema } from './schemas/store.schema/store.schema';
import { SharedModule } from 'src/shared/shared.module';
// import { UsersModule } from '../users/users.module';
import { StoresController } from './stores.controller';
import { StoresService } from './stores.service';
import { UsersModule } from '../users/users.module';

@Module({
    imports: [
        MongooseModule.forFeatureAsync([
            {
                name: 'Stores',
                useFactory: () => {
                    // StoreSchema.index({ userId: 1 }, { unique: true });
                    StoreSchema.index({ name: 'text' });

                    StoreSchema.set('toJSON', {
                        getters: true,
                        transform: (doc, ret, options) => {
                            ret.storeId = ret._id;
                            delete ret._id;
                            delete ret.id;
                            delete ret.__v;
                        },
                    });

                    return StoreSchema;
                },
            },
        ]),

        forwardRef(() => SharedModule),
        forwardRef(() => UsersModule),
    ],
    controllers: [StoresController],
    providers: [StoresService],
    exports: [StoresService],
})
export class StoresModule { }
