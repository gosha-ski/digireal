import { Entity, PrimaryGeneratedColumn, Column, OneToMany, Check } from 'typeorm';
import { TransactionHistory } from './transaction_history.entity';

@Entity('users')
@Check(`"balance" >= 0`) 
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  balance: number;

  @OneToMany(() => TransactionHistory, th => th.user)
  transactionHistory: TransactionHistory[];
}
