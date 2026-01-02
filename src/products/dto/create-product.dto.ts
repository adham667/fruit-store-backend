
import { IsString, IsNumber, IsOptional, IsEnum } from 'class-validator';

export class CreateProductDto {
	@IsString()
	name: string;

	@IsEnum(['fruit', 'vegetable'])
	type: 'fruit' | 'vegetable';

	@IsNumber()
	price: number;

	@IsOptional()
	@IsString()
	imageUrl?: string;

	@IsOptional()
	@IsString()
	description?: string;
}
