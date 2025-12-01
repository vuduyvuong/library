import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Member } from '../entities/member.entity';

@Injectable()
export class MembersService {
  constructor(
    @InjectRepository(Member)
    private readonly membersRepo: Repository<Member>,
  ) {}

  findAll() {
    return this.membersRepo.find();
  }

  findOne(id: number) {
    return this.membersRepo.findOne({ where: { id } });
  }

  create(data: Partial<Member>) {
    const member = this.membersRepo.create(data);
    return this.membersRepo.save(member);
  }

  async update(id: number, data: Partial<Member>) {
    await this.membersRepo.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.membersRepo.delete(id);
    return { deleted: true };
  }
}


