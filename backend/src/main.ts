import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS so the frontend (localhost:3000) can call this backend (localhost:3001)
  // In Java, this is like adding a CORS filter in web.xml
  app.enableCors({
    origin: 'http://localhost:3000', // Only allow requests from the frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allowed HTTP methods
    credentials: true, // Allow cookies/auth headers
  });

  // Set a global prefix so all API routes start with /api
  // For example: GET /api/tasks instead of GET /tasks
  // This is like mapping all servlets under /api/* in web.xml
  app.setGlobalPrefix('api');

  // Listen on port 3001 (frontend uses 3000)
  await app.listen(process.env.PORT ?? 3001);
  console.log(`Backend is running on: http://localhost:3001`);
}
bootstrap();
