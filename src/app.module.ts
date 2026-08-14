import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { typeOrmConfig } from './config/typeorm.config'
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { PermissionsModule } from './permissions/permissions.module';
import { RegionsModule } from './regions/regions.module';
import { RequestersModule } from './requesters/requesters.module';
import { RequestTypesModule } from './request_types/request_types.module';
import { RequestStatusModule } from './request_status/request_status.module';
import { RequestPrioritiesModule } from './request_priorities/request_priorities.module';
import { RequestDocumentTypesModule } from './request_document_types/request_document_types.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRootAsync({
      useFactory: typeOrmConfig,
      inject: [ConfigService]
    }),
    UsersModule,
    RolesModule,
    PermissionsModule,
    RegionsModule,
    RequestersModule,
    RequestTypesModule,
    RequestStatusModule,
    RequestPrioritiesModule,
    RequestDocumentTypesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
