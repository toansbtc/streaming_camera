import { Module } from '@nestjs/common';
import { camera_record_module } from './module/camera_record_module';
import { controlCamera } from './controller/control_camera';
import { camera_record_service } from './service/camera_record_service';
import { checkingDetectiveService } from './service/checking_detect_service';
import { checkingDetectModule } from './module/checking_detect_module';
import { checkingEmptyStorage } from './factoryInject/checking_empty_storage';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { checkingEmptyStorageModule } from './module/checking_empty_storage_module';
import { CRUDAccountService } from 'prisma/queryData/CRUDUser';
import { controlAccount } from './controller/control_account';
import { prismaClientModule } from './module/prisma_module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
  JwtModule.register({
    secret: process.env.SECRET_KEY || "defaul",
    signOptions: { expiresIn: '1h' }
  }),
    checkingDetectModule, prismaClientModule],
  providers: [camera_record_service, CRUDAccountService],
  controllers: [controlCamera, controlAccount],
})
export class AppModule { }
