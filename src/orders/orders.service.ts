import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order, OrderDocument } from './orders.schema';

@Injectable()
export class OrdersService {
  // User-facing: Get a specific order for a user (ownership check)
  async findOneForUser(orderId: string, userId: string): Promise<Order> {
    const order = await this.orderModel.findOne({ _id: orderId, user: userId }).populate('user').populate('items.product').exec();
    if (!order) throw new NotFoundException('Order not found or access denied');
    return order;
  }
  constructor(
    @InjectModel('Order') private orderModel: Model<OrderDocument>,
  ) {}

  async create(createOrderDto: CreateOrderDto, userId: string): Promise<Order> {
    const productModel = this.orderModel.collection.conn.model('Product');
    
    let totalPrice = 0;
    for (const item of createOrderDto.items) {
      const product = await productModel.findById(item.product);
      if (!product) throw new NotFoundException(`Product ${item.product} not found`);
      totalPrice += product.price * item.quantity;
    }

    const createdOrder = new this.orderModel({
      ...createOrderDto,
      user: userId,
      totalPrice,
    });
    return createdOrder.save();
  }

  async findAll(): Promise<Order[]> {
    return this.orderModel.find().populate('user').populate('items.product').exec();
  }

  async findOne(id: string): Promise<Order> {
    const order = await this.orderModel.findById(id).populate('user').populate('items.product').exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async update(id: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
    const order = await this.orderModel.findByIdAndUpdate(id, updateOrderDto, { new: true }).populate('user').populate('items.product').exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  async remove(id: string): Promise<Order> {
    const order = await this.orderModel.findByIdAndDelete(id).exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
  async findByUser(userId: string): Promise<Order[]> {
    return this.orderModel.find({ user: userId }).populate('user').populate('items.product').exec();
  }

  async updateStatus(id: string, status: 'pending' | 'delivered' | 'cancelled'): Promise<Order> {
    const order = await this.orderModel.findByIdAndUpdate(id, { status }, { new: true }).populate('user').populate('items.product').exec();
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
