import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity('transaction_history')
export class TransactionHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  action: string;

  @Column('decimal', { precision: 10, scale: 2 })
  amount: number;

  @Column('timestamp', { default: () => 'CURRENT_TIMESTAMP' })
  ts: Date;

  @ManyToOne(() => User, user => user.transactionHistory)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
