import { Injectable, Scope, OnModuleInit, Logger } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class TransientService implements OnModuleInit {
  private readonly logger = new Logger(TransientService.name);

  constructor() {
    this.logger.verbose(`TransientService.constructor() is called`);
  }

  onModuleInit() {
    if(this.logger){
      this.logger.verbose(`TransientService.onModuleInit() is called`);
    }
    else{
      console.error('TransientService.onModuleInit() is called but constructor was not called');
    }
  }
}
