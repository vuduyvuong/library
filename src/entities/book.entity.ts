import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Author } from './author.entity';
import { Category } from './category.entity';
import { Loan } from './loan.entity';

@Entity()
export class Book {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description?: string;

  @Column()
  isbn: string;

  @Column({ default: 0 })
  totalCopies: number;

  @Column({ default: 0 })
  availableCopies: number;

  // De don gian, cho phep sach khong bat buoc phai co tac gia/loai
  @ManyToOne(() => Author, (author) => author.books, { eager: true, nullable: true })
  author?: Author;

  @ManyToOne(() => Category, (category) => category.books, { eager: true, nullable: true })
  category?: Category;

  @OneToMany(() => Loan, (loan) => loan.book)
  loans: Loan[];
}

