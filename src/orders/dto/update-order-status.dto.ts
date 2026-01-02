import { IsEnum } from 'class-validator';

export class UpdateOrderStatusDto {
  @IsEnum(['pending', 'delivered', 'cancelled'])
  status: 'pending' | 'delivered' | 'cancelled';
}
