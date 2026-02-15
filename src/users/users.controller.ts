import { Controller, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { DeductBalanceDto } from './dto/deduct_balance.dto';

@Controller('users')
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@Post(':id/deduct')
	async deductBalance( @Param('id', ParseIntPipe) userId: number, @Body() dto: DeductBalanceDto ) {
		await this.usersService.deductBalance(userId, dto.amount);
		return { message: 'Balance deducted successfully' };
	}
}
