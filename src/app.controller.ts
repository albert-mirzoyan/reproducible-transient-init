import { Controller, Get} from '@nestjs/common';
import { AppService } from './app.service';
import { TransientService } from './transient.service';
import { RequestService } from './request.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly transientService: TransientService,
    private readonly requestService: RequestService
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
