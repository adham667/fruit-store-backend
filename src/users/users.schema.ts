
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  _id?: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true })
  passwordHash: string;

  @Prop()
  phone: string;

  @Prop()
  address: string;

  @Prop({
    type: {
      plan: { type: String, enum: ['monthly', 'yearly', null], default: null },
      status: { type: String, enum: ['active', 'expired', 'canceled', null], default: null },
      startDate: { type: Date, default: null },
      endDate: { type: Date, default: null },
    },
    default: null,
  })
  subscription: any;

  @Prop({ default: 'user', enum: ['user', 'admin'] })
  role: 'user' | 'admin';
}

export const UserSchema = SchemaFactory.createForClass(User);
