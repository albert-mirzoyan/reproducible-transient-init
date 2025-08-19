import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RequestService } from './request.service';
import { TransientService } from './transient.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, TransientService, RequestService],
})
export class AppModule {}
