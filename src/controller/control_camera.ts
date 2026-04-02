import { Body, Controller, Get, Inject, Post } from "@nestjs/common";
import { timeEndRecord } from "src/configParameter/dataConfigFile";
import { camera_record_service } from "src/service/camera_record_service";
import { checkingDetectiveService } from "src/service/checking_detect_service";
import { json } from "stream/consumers";

@Controller('ezviz')
export class controlCamera {
    constructor(private readonly cameraRecordService: camera_record_service,
                private checkingDetect:checkingDetectiveService,
               ) { }

    @Post('callback')
    handleCallback(@Body() body: any) {
        const detected = this.isReleventAlarm(body)

        if (detected && this.checkingDetect.hasUpload) {
            this.cameraRecordService.start_recording()
            this.checkingDetect.timeDetect=Date.now()
        }
    }




    private isReleventAlarm(body: any) {
        const raw = JSON.stringify(body).toLocaleLowerCase()

        return (
            raw.includes('human') ||
            raw.includes('person') ||
            raw.includes('motion') ||
            raw.includes('moving')
        )
    }
}