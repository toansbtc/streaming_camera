import { Inject, Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { timeEndRecord } from "src/configParameter/dataConfigFile";
import { camera_record_service } from "./camera_record_service";

@Injectable()
export class checkingDetectiveService implements OnModuleInit, OnModuleDestroy {
    timeout: NodeJS.Timeout
    constructor(private cameraRecordService: camera_record_service,
        @Inject('testClass') private checkStorage: string) { }

    onModuleInit() {
        console.log('checking detect ', this.checkStorage)
        this.checkingDetective()
    }
    onModuleDestroy() {
        clearInterval(this.timeout)
    }
    public timeDetect
    public hasUpload = true


    private checkingDetective() {
        this.timeout = setInterval(() => {
            if (Date.now() - this.timeDetect > timeEndRecord) {
                this.uploadFile(this.cameraRecordService.stop_recording())
            }
        }, 15000)
    }

    private uploadFile(filePath) {
        this.hasUpload = false



    }
}