import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { ValidationPipe, Logger } from "@nestjs/common";
import helmet from "helmet";

async function start() {
  try {
    const app = await NestFactory.create(AppModule);

    app.use(helmet());
    app.enableCors({
      origin: process.env.CLIENT_URL || "http://localhost:3000",
      methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
      credentials: true,
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.setGlobalPrefix("api/v1");
    app.enableShutdownHooks();

    const PORT = process.env.PORT || 3003;
    await app.listen(PORT);
    Logger.log(`🚀 Server started on port = ${PORT}`);
  } catch (error) {
    console.error("Error starting the application:", error);
  }
}
start();
