import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class BookMicroController {
  constructor(private readonly bookService: BookService) { }

  @EventPattern("hello")
  async hello(data: string) {
    console.log(data)
  }

  @EventPattern("book_created")
  create(@Payload() createBookDto: CreateBookDto) {
    return this.bookService.create(createBookDto);
  }

  // @Get()
  // findAll() {
  //   return this.bookService.findAll();
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.bookService.findOne(+id);
  // }

  @EventPattern("book_updated")
  update(@Payload('id') id: string, @Payload() updateBookDto: UpdateBookDto) {
    return this.bookService.update(+id, updateBookDto);
  }

  @EventPattern('book_deleted')
  remove(id: string) {
    return this.bookService.remove(+id);
  }
}
