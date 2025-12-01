import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Loan } from '../entities/loan.entity';
import { Book } from '../entities/book.entity';
import { Member } from '../entities/member.entity';

@Injectable()
export class LoansService {
  constructor(
    @InjectRepository(Loan)
    private readonly loansRepo: Repository<Loan>,
    @InjectRepository(Book)
    private readonly booksRepo: Repository<Book>,
    @InjectRepository(Member)
    private readonly membersRepo: Repository<Member>,
  ) {}

  findAll() {
    return this.loansRepo.find({
      relations: ['book', 'member'],
    });
  }

  findOne(id: number) {
    return this.loansRepo.findOne({
      where: { id },
      relations: ['book', 'member'],
    });
  }

  async create(data: { bookId: number; memberId: number; loanDate: string }) {
    const book = await this.booksRepo.findOne({ where: { id: data.bookId } });
    if (!book) throw new NotFoundException('Book not found');
    const member = await this.membersRepo.findOne({
      where: { id: data.memberId },
    });
    if (!member) throw new NotFoundException('Member not found');

    const loan = this.loansRepo.create({
      book,
      member,
      loanDate: data.loanDate,
      isReturned: false,
    });
    const savedLoan = await this.loansRepo.save(loan);
    // Reload de dam bao co day du thong tin
    return this.findOne(savedLoan.id);
  }

  async markReturned(id: number, returnDate: string) {
    const loan = await this.findOne(id);
    if (!loan) throw new NotFoundException('Loan not found');
    loan.isReturned = true;
    loan.returnDate = returnDate;
    return this.loansRepo.save(loan);
  }

  async remove(id: number) {
    await this.loansRepo.delete(id);
    return { deleted: true };
  }
}


