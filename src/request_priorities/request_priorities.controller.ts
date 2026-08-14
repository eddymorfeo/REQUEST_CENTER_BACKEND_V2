import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RequestPrioritiesService } from './request_priorities.service';
import { CreateRequestPriorityDto } from './dto/create-request_priority.dto';
import { UpdateRequestPriorityDto } from './dto/update-request_priority.dto';

@Controller('request-priorities')
export class RequestPrioritiesController {
  constructor(private readonly requestPrioritiesService: RequestPrioritiesService) {}

  @Post()
  create(@Body() createRequestPriorityDto: CreateRequestPriorityDto) {
    return this.requestPrioritiesService.create(createRequestPriorityDto);
  }

  @Get()
  findAll() {
    return this.requestPrioritiesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.requestPrioritiesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRequestPriorityDto: UpdateRequestPriorityDto) {
    return this.requestPrioritiesService.update(+id, updateRequestPriorityDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.requestPrioritiesService.remove(+id);
  }
}
