
import { IsMongoId, IsArray, ValidateNested, IsNumber, Min, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

class OrderItemDto {
	@IsMongoId()
	product: string;

	@IsNumber()
	@Min(1)
	quantity: number;
}

export class CreateOrderDto {
	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => OrderItemDto)
	items: OrderItemDto[];

	@IsOptional()
	@IsEnum(['pending', 'delivered', 'cancelled'])
	status?: 'pending' | 'delivered' | 'cancelled';
}
