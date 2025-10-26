import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { MongooseModule } from '@nestjs/mongoose';
import { OrdersModule } from './app-modules/orders/orders.module';
import { PermissionsModule } from './app-modules/permissions/permissions.module';
import { ProductsModule } from './app-modules/products/products.module';
import { SeederModule } from './app-modules/seeder/seeder.module';
import { TokensModule } from './app-modules/tokens/tokens.module';
import { UsersModule } from './app-modules/users/users.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import appConfiguration from './config/app.configuration';
import { GenericExceptionFilter } from './shared/filters/generic-exception/generic-exception.filter';
import { HttpExceptionFilter } from './shared/filters/http-exception/http-exception.filter';
import { PermissionGuard } from './shared/guards/permission/permission.guard';
import { TokenGuard } from './shared/guards/token/token.guard';
import { SharedModule } from './shared/shared.module';
import { PaymentsModule } from './app-modules/payments/payments.module';
import { StoresModule } from './app-modules/stores/stores.module';
// import razorpayConfiguration from './config/razorpay.configuration'; razorpayConfiguration

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfiguration,],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        // Replace <db_username> and <db_password> with your credentials
        const uri = `mongodb+srv://e-commerce:Admin123@dhriticluster.nzj7kyb.mongodb.net/e-commerce?retryWrites=true&w=majority`;

        return {
          uri,
          useNewUrlParser: true,
          useUnifiedTopology: true,
        };
      },
      inject: [ConfigService],
      // useFactory: async (configService: ConfigService) => ({
      //   uri:
      //     'mongodb://' +
      //     configService.get<string>('db.host') +
      //     ':' +
      //     configService.get<string>('db.port') +
      //     '/' +
      //     configService.get<string>('db.name'),
      // }),
      // inject: [ConfigService],
    }),

    SharedModule,
    TokensModule,
    PermissionsModule,
    UsersModule,
    SeederModule,
    ProductsModule,
    OrdersModule,
    PaymentsModule,
    StoresModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: GenericExceptionFilter,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
    {
      provide: APP_GUARD,
      useClass: TokenGuard,
    },
    {
      provide: APP_GUARD,
      useClass: PermissionGuard,
    },
  ],
})
export class AppModule { }
