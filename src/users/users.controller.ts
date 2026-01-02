
import { Controller, Get, Post, Body, Patch, Param, Delete, Put, UseGuards, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
  
  // --- User-facing endpoints ---
  
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@Request() req) {
    return this.usersService.findOne(req.user.userId);
  }
  
  @UseGuards(JwtAuthGuard)
  @Put('me')
  updateMe(@Request() req, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(req.user.userId, updateUserDto);
  }
  
  @UseGuards(JwtAuthGuard)
  @Delete('me')
  deleteMe(@Request() req) {
    return this.usersService.remove(req.user.userId);
  }

  // Subscription endpoints
  @UseGuards(JwtAuthGuard)
  @Post('me/subscription')
  startSubscription(@Request() req, @Body() body: any) {
    return this.usersService.startSubscription(req.user.userId, body);
  }
  
  @UseGuards(JwtAuthGuard)
  @Put('me/subscription')
  updateSubscription(@Request() req, @Body() body: any) {
    return this.usersService.updateSubscription(req.user.userId, body);
  }
  
  @UseGuards(JwtAuthGuard)
  @Delete('me/subscription')
  cancelSubscription(@Request() req) {
    return this.usersService.cancelSubscription(req.user.userId);
  }

  // --- Admin endpoints --- TODO: Add AdminGuard
  
    @Post()
    create(@Body() createUserDto: CreateUserDto) {
      return this.usersService.create(createUserDto);
    }
  
    @Get()
    findAll() {
      return this.usersService.findAll();
    }
  
    @Get(':id')
    findOne(@Param('id') id: string) {
      return this.usersService.findOne(id);
    }
  
    @Patch(':id')
    update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
      return this.usersService.update(id, updateUserDto);
    }
  
    @Delete(':id')
    remove(@Param('id') id: string) {
      return this.usersService.remove(id);
    }
}
