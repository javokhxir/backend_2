import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import {MongooseModule} from "@nestjs/mongoose"
import { BookModule } from './books/book.module';

@Module({
  imports: [
    MongooseModule.forRoot("mongodb://localhost:27017/micro"),
    ProductModule,
    BookModule
  ],
})
export class AppModule {}
