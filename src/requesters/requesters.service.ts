import { Injectable } from '@nestjs/common';
import { CreateRequesterDto } from './dto/create-requester.dto';
import { UpdateRequesterDto } from './dto/update-requester.dto';

@Injectable()
export class RequestersService {
  create(createRequesterDto: CreateRequesterDto) {
    return 'This action adds a new requester';
  }

  findAll() {
    return `This action returns all requesters`;
  }

  findOne(id: number) {
    return `This action returns a #${id} requester`;
  }

  update(id: number, updateRequesterDto: UpdateRequesterDto) {
    return `This action updates a #${id} requester`;
  }

  remove(id: number) {
    return `This action removes a #${id} requester`;
  }
}
