import { Module } from '@nestjs/common';
import { RequestTypesService } from './request_types.service';
import { RequestTypesController } from './request_types.controller';

@Module({
  controllers: [RequestTypesController],
  providers: [RequestTypesService],
})
export class RequestTypesModule {}
