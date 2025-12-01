import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Book } from './book.entity';
import { Member } from './member.entity';

@Entity()
export class Loan {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Book, (book) => book.loans)
  book: Book;

  @ManyToOne(() => Member, (member) => member.loans)
  member: Member;

  @Column({ type: 'date' })
  loanDate: string;

  @Column({ type: 'date', nullable: true })
  returnDate?: string;

  @Column({ default: false })
  isReturned: boolean;
}


