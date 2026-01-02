
import { Controller, Get, Post, Body, Patch, Param, Delete, Put, Query, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}


  // User-facing: Place an order (authenticated)
  @UseGuards(JwtAuthGuard)
  @Post()
  createOrder(@Request() req, @Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto, req.user.userId);
  }
  // User-facing: Get all orders for current user
  @UseGuards(JwtAuthGuard)
  @Get('my')
  getMyOrders(@Request() req) {
    return this.ordersService.findByUser(req.user.userId);
  }

  // User-facing: Get details of a specific order for current user
  @UseGuards(JwtAuthGuard)
  @Get('my/:id')
  getMyOrderById(@Request() req, @Param('id') id: string) {
    return this.ordersService.findOneForUser(id, req.user.userId);
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.ordersService.update(id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordersService.remove(id);
  }

  // GET /users/:id/orders – Get all orders of a specific user
  @Get('/users/:userId/orders')
  getOrdersByUser(@Param('userId') userId: string) {
    return this.ordersService.findByUser(userId);
  }

  // PUT /orders/:id/status – Update order status
  @Put(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, body.status);
  }
}
