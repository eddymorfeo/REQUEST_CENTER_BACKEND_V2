import { Module } from '@nestjs/common';
import { RequestersService } from './requesters.service';
import { RequestersController } from './requesters.controller';

@Module({
  controllers: [RequestersController],
  providers: [RequestersService],
})
export class RequestersModule {}
