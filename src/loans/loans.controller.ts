import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { LoansService } from './loans.service';

@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  findAll() {
    return this.loansService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.loansService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: { bookId: number; memberId: number; loanDate: string }) {
    return this.loansService.create(body);
  }

  @Patch(':id/return')
  markReturned(@Param('id') id: string, @Body() body: { returnDate: string }) {
    return this.loansService.markReturned(Number(id), body.returnDate);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.loansService.remove(Number(id));
  }
}


