import { Global, Module } from "@nestjs/common";
import { prismaClient } from "prisma/queryData/prismaClient";

@Global()
@Module({
    providers:[prismaClient],
    exports:[prismaClient]
})

export class prismaClientModule{}