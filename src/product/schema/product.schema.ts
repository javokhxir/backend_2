
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ProductDocumen = HydratedDocument<Product>;

@Schema()
export class Product {
    @Prop()
    id: string;

    @Prop()
    title: string;

    @Prop()
    price: number;

    @Prop()
    image: string;

    @Prop()
    likes: number;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
