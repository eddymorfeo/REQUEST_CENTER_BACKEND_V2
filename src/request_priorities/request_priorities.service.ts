import { Injectable } from '@nestjs/common';
import { CreateRequestPriorityDto } from './dto/create-request_priority.dto';
import { UpdateRequestPriorityDto } from './dto/update-request_priority.dto';

@Injectable()
export class RequestPrioritiesService {
  create(createRequestPriorityDto: CreateRequestPriorityDto) {
    return 'This action adds a new requestPriority';
  }

  findAll() {
    return `This action returns all requestPriorities`;
  }

  findOne(id: number) {
    return `This action returns a #${id} requestPriority`;
  }

  update(id: number, updateRequestPriorityDto: UpdateRequestPriorityDto) {
    return `This action updates a #${id} requestPriority`;
  }

  remove(id: number) {
    return `This action removes a #${id} requestPriority`;
  }
}
