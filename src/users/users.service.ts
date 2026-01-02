
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User, UserDocument } from './users.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel('User') private userModel: Model<UserDocument>,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const { password, ...rest } = createUserDto;
    // Hash password if plain text is provided
    const passwordHash = await bcrypt.hash(password, 10);

    // Create a new object with the correct Shape
    const createdUser = new this.userModel({
      ...rest,
      passwordHash,
    });
    return createdUser.save();
  }

  async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }

  async findOne(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }


  async findByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ email }).exec();
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async remove(id: string): Promise<User> {
    const user = await this.userModel.findByIdAndDelete(id).exec();
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async startSubscription(userId: string, subscription: any): Promise<User> {
  const user = await this.userModel.findByIdAndUpdate(
    userId,
    { $set: { subscription } },
    { new: true },
  ).exec();
  if (!user) throw new NotFoundException('User not found');
  return user;
}

async updateSubscription(userId: string, subscription: any): Promise<User> {
  return this.startSubscription(userId, subscription);
}

async cancelSubscription(userId: string): Promise<User> {
  const user = await this.userModel.findByIdAndUpdate(
    userId,
    { $set: { subscription: null } },
    { new: true },
  ).exec();
  if (!user) throw new NotFoundException('User not found');
  return user;
}
}
