import { Injectable } from "@nestjs/common";

@Injectable()
export class checkingEmptyStorage{
    isEmpty(){
        return true
    }
}