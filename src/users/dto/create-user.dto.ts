
import { IsString, IsEmail, IsOptional, IsEnum, IsObject } from 'class-validator';

export class CreateUserDto {
	@IsString()
	name: string;

	@IsEmail()
	email: string;

	@IsString()
	password: string;

	@IsOptional()
	@IsString()
	phone?: string;

	@IsOptional()
	@IsString()
	address?: string;

	@IsOptional()
	@IsObject()
	subscription?: {
		plan?: 'monthly' | 'yearly' | null;
		status?: 'active' | 'expired' | 'canceled' | null;
		startDate?: Date | null;
		endDate?: Date | null;
	};
}
