import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { User } from '../users/users.schema';
import { Product } from '../products/products.schema';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  user: Types.ObjectId;

  @Prop([
    {
      product: { type: Types.ObjectId, ref: Product.name, required: true },
      quantity: { type: Number, required: true, min: 1 },
    },
  ])
  items: {
    product: Types.ObjectId;
    quantity: number;
  }[];

  @Prop({ required: true })
  totalPrice: number;

  
  @Prop({ default: 'pending', enum: ['pending', 'delivered', 'cancelled'] })
  status: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
