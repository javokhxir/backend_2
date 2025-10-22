import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
    const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
        transport: Transport.RMQ,
        options: {
            urls: ["amqps://qnfmuypb:le6aH5xsnSW2_P1RMGPj9WLAi9NlQtLT@cow.rmq2.cloudamqp.com/qnfmuypb"],
            queue: 'products_queue',
            queueOptions: {
                durable: false
            },
        },
    });

    app.listen()
}
bootstrap();
