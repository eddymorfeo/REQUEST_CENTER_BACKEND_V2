import {
  BadRequestException,
  Injectable,
  ParseUUIDPipe,
} from '@nestjs/common';

@Injectable()
export class IdValidationPipe extends ParseUUIDPipe {
  constructor() {
    super({
      version: '4',
      exceptionFactory: () =>
        new BadRequestException(
          'El identificador proporcionado no es un UUID válido',
        ),
    });
  }
}