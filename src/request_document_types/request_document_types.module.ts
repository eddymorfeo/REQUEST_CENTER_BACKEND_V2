import { Module } from '@nestjs/common';
import { RequestDocumentTypesService } from './request_document_types.service';
import { RequestDocumentTypesController } from './request_document_types.controller';

@Module({
  controllers: [RequestDocumentTypesController],
  providers: [RequestDocumentTypesService],
})
export class RequestDocumentTypesModule {}
