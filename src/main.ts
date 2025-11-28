import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import * as cookieParser from 'cookie-parser';
import * as express from 'express';

import helmet from 'helmet';
import { CoreModule } from './core/core.module.js';
import { logger } from './shared/middlewares/logger.middleware.js';
import * as graphqlUploadExpress from 'graphql-upload/graphqlUploadExpress.js';

async function bootstrap() {
  const app = await NestFactory.create(CoreModule, { rawBody: true });

  const config = app.get(ConfigService);

  app.use(helmet());

  // Ограничиваем размер JSON и URL-encoded запросов
  app.use(express.json({ limit: '50kb' }));
  app.use(express.urlencoded({ extended: true, limit: '50kb' }));

  // const allowedOrigins = config.getOrThrow<string>('ALLOWED_ORIGIN').split(',');

  // app.enableCors({
  //   origin: (origin, callback) => {
  //     if (!origin || allowedOrigins.includes(origin)) {
  //       callback(null, true);
  //     } else {
  //       callback(new Error('Not allowed by CORS'));
  //     }
  //   },
  //   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  //   allowedHeaders: [
  //     'Content-Type',
  //     'Apollo-Require-Preflight', // Для Apollo Client
  //     'X-Apollo-Operation-Name',
  //   ],
  //   credentials: true,
  //   exposedHeaders: ['set-cookie'],
  // });

  app.use(logger);

  // app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')));

  app.use(config.getOrThrow<string>('GRAPHQL_PREFIX'), graphqlUploadExpress());

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  await app.listen(config.getOrThrow<number>('APPLICATION_PORT'));
}
bootstrap();
