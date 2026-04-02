import { Module } from "@nestjs/common";
import { checkingEmptyStorage } from "src/factoryInject/checking_empty_storage";

@Module({
    providers:[
        {
            provide: 'testClass',
            useFactory: (checking: checkingEmptyStorage) => {
              const value = checking.isEmpty()
                ? process.env.DRIVE_STORAGE
                : process.env.CLOUD_STORAGE;
      
              console.log('factory value =', value);
              return value;
            },
            inject: [checkingEmptyStorage]
          },
          checkingEmptyStorage
    ],
    exports:['testClass']
})

export class checkingEmptyStorageModule{}