import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RequestDocumentTypesService } from './request_document_types.service';
import { CreateRequestDocumentTypeDto } from './dto/create-request_document_type.dto';
import { UpdateRequestDocumentTypeDto } from './dto/update-request_document_type.dto';

@Controller('request-document-types')
export class RequestDocumentTypesController {
  constructor(private readonly requestDocumentTypesService: RequestDocumentTypesService) {}

  @Post()
  create(@Body() createRequestDocumentTypeDto: CreateRequestDocumentTypeDto) {
    return this.requestDocumentTypesService.create(createRequestDocumentTypeDto);
  }

  @Get()
  findAll() {
    return this.requestDocumentTypesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.requestDocumentTypesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRequestDocumentTypeDto: UpdateRequestDocumentTypeDto) {
    return this.requestDocumentTypesService.update(+id, updateRequestDocumentTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.requestDocumentTypesService.remove(+id);
  }
}
