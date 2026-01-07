import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export default async function (app: INestApplication) {
  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) return;

  const builder = new DocumentBuilder()
    .setTitle('Remote Employee Tracking API')
    .setDescription('API documentation for Admin + Employee system')
    .setVersion('1.0.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      'accessToken',
    )
    .build();

  const document = SwaggerModule.createDocument(app, builder, {
    deepScanRoutes: true,
  });

  SwaggerModule.setup('/docs', app, document, {
    explorer: true,
    customSiteTitle: 'API Docs',
    swaggerOptions: {
      docExpansion: 'none',
      filter: true,
      showRequestDuration: true,
      persistAuthorization: true,
    },
  });
}
