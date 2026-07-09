import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true }); // required for webhook signature verification
  app.enableCors();
  const port = process.env.CORE_API_PORT ?? 4000;
  await app.listen(port);
  console.log(`[core-api] listening on port ${port}`);
}
bootstrap();
