import { Module } from "@nestjs/common";
import { camera_record_service } from "src/service/camera_record_service";

@Module({
    providers:[camera_record_service],
    exports:[camera_record_service]
})
export class camera_record_module{}