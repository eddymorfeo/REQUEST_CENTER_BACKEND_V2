import { Module } from '@nestjs/common';
import { RequestPrioritiesService } from './request_priorities.service';
import { RequestPrioritiesController } from './request_priorities.controller';

@Module({
  controllers: [RequestPrioritiesController],
  providers: [RequestPrioritiesService],
})
export class RequestPrioritiesModule {}
