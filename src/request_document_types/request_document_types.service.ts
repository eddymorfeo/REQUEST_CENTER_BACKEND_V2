import { Injectable } from '@nestjs/common';
import { CreateRequestDocumentTypeDto } from './dto/create-request_document_type.dto';
import { UpdateRequestDocumentTypeDto } from './dto/update-request_document_type.dto';

@Injectable()
export class RequestDocumentTypesService {
  create(createRequestDocumentTypeDto: CreateRequestDocumentTypeDto) {
    return 'This action adds a new requestDocumentType';
  }

  findAll() {
    return `This action returns all requestDocumentTypes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} requestDocumentType`;
  }

  update(id: number, updateRequestDocumentTypeDto: UpdateRequestDocumentTypeDto) {
    return `This action updates a #${id} requestDocumentType`;
  }

  remove(id: number) {
    return `This action removes a #${id} requestDocumentType`;
  }
}
