import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './common/database/database.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { VerticalModule } from './vertical/vertical.module';
import { ProfileModule } from './profile/profile.module';
import { DiscoveryModule } from './discovery/discovery.module';
import { InteractionModule } from './interaction/interaction.module';
import { ChatModule } from './chat/chat.module';
import { BullModule } from '@nestjs/bullmq';
import { VerticalContextMiddleware } from './common/middleware/vertical-context.middleware';

import { NotificationModule } from './notification/notification.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DatabaseModule,
    NotificationModule,
    AuthModule,
    VerticalModule,
    ProfileModule,
    DiscoveryModule,
    InteractionModule,
    ChatModule,
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379') || 6379,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(VerticalContextMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
