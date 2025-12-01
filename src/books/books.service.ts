import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from '../entities/book.entity';

@Injectable()
export class BooksService {
  constructor(
    @InjectRepository(Book)
    private readonly booksRepo: Repository<Book>,
  ) {}

  findAll() {
    return this.booksRepo.find();
  }

  findOne(id: number) {
    return this.booksRepo.findOne({ where: { id } });
  }

  create(data: Partial<Book>) {
    const total = data.totalCopies ?? 1;
    const book = this.booksRepo.create({
      ...data,
      totalCopies: total,
      availableCopies: data.availableCopies ?? total,
    });
    return this.booksRepo.save(book);
  }

  async update(id: number, data: Partial<Book>) {
    await this.booksRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.booksRepo.delete(id);
    return { deleted: true };
  }
}


