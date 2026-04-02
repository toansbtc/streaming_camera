import { Module } from "@nestjs/common";
import { camera_record_module } from "./camera_record_module";
import { checkingDetectiveService } from "src/service/checking_detect_service";
import { checkingEmptyStorageModule } from "./checking_empty_storage_module";
import { controlCamera } from "src/controller/control_camera";
import { camera_record_service } from "src/service/camera_record_service";
import { storageService } from "src/service/storage_service";

@Module({
    imports:[camera_record_module,checkingEmptyStorageModule],
    providers:[storageService,],
    exports:[storageService]
})
 export class storageModule{}