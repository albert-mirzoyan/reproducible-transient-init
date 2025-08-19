import { Injectable, Scope, OnModuleInit, Logger } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST })
export class RequestService implements OnModuleInit {
  private readonly logger = new Logger(RequestService.name);

  constructor() {
    this.logger.log(`RequestService.constructor() is called`);
  }

  onModuleInit() {
    this.logger.log(`RequestService.onModuleInit() is called`);
  }
}
