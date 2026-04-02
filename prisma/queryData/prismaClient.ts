import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "generated/prisma/client";


@Injectable()
export class prismaClient extends PrismaClient implements OnModuleInit,OnModuleDestroy{
    // constructor(){
    //     super({log:["error","info"],accelerateUrl:`${process.env.DATABASE_URL!}`});
    // }
    async onModuleInit() {
        await this.$connect()
    }
    async onModuleDestroy() {
       await this.$disconnect()
    }
    
}