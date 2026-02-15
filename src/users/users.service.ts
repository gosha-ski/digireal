import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { User } from './entities/user.entity';
import { TransactionHistory } from './entities/transaction_history.entity';

@Injectable()
export class UsersService {
	constructor(
		private dataSource: DataSource,

		@InjectRepository(User)
		private usersRepository: Repository<User>,

		@InjectRepository(TransactionHistory)
		private transactionHistoryRepository: Repository<TransactionHistory>,
		) {}

	async deductBalance(userId: number, amount: number): Promise<void> {
		await this.dataSource.transaction(async manager => {
			const result = await manager
			.createQueryBuilder()
			.update(User)
			.set({ balance: () => `"balance" - ${amount}` })
			.where('id = :userId AND balance >= :amount', { userId, amount })
			.returning('*')
			.execute();

			if (result.affected === 0) {
				const userExists = await manager.findOne(User, { where: { id: userId } });
				if (!userExists) {
					throw new NotFoundException('User not found');
				}
				throw new BadRequestException('Insufficient balance');
			}

			const user = result.raw[0];

			const transaction = manager.create(TransactionHistory, {
				user,
				action: 'DEDUCT',
				amount,
			});
			await manager.save(transaction);
		});
	}
}
