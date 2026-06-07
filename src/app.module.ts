import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { ListingsModule } from './listings/listings.module';
import { NftsModule } from './nfts/nfts.module';
import { CollectionsModule } from './collections/collections.module';

@Module({
  imports: [
    UsersModule,
    CollectionsModule,
    NftsModule,
    ListingsModule,
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}