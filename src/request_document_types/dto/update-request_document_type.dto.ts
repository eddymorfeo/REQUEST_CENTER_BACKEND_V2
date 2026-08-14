import { PartialType } from '@nestjs/mapped-types';
import { CreateRequestDocumentTypeDto } from './create-request_document_type.dto';

export class UpdateRequestDocumentTypeDto extends PartialType(CreateRequestDocumentTypeDto) {}
