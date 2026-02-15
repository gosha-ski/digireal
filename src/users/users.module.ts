import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';
import { TransactionHistory } from './entities/transaction_history.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, TransactionHistory])],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}