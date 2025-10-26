import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { AppResponseInterceptor } from './shared/interceptors/app-response/app-response.interceptor';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as express from 'express';
import { join } from 'path';


async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // app.use(helmet());
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", "https://checkout.razorpay.com"],
          frameSrc: ["'self'", "https://api.razorpay.com", "https://checkout.razorpay.com"],
          connectSrc: ["'self'", "https://api.razorpay.com", "http://localhost:4107"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://checkout.razorpay.com"],
          imgSrc: ["'self'", "data:", "https:"],
        },
      },
    }),
  );

  app.enableCors();

  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalInterceptors(new AppResponseInterceptor());

  app.use('/public', express.static(join(__dirname, '..', 'public')));

  let configService = app.get(ConfigService);

  // ✅ Swagger configuration
  const swaggerConfig = new DocumentBuilder()
    .setTitle('My App API')
    .setDescription('API documentation for the application')
    .setVersion('1.0')
    .addBearerAuth() // Adds JWT Authorization header
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  // await app.listen(configService.get('app.port'));

  const port = configService.get<number>('app.port') || 3000;
  console.log(`🚀 Application running on: http://localhost:${port}`);
  console.log(`📖 Swagger docs available at: http://localhost:${port}/api/docs`);
  console.log(`💳 Test payment page: http://localhost:${port}/public/payment.html`);
  await app.listen(port);
}
bootstrap();
