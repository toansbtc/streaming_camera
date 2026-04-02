import { Body, Controller, Get, Inject, Post } from "@nestjs/common";
import * as bcrypt from 'bcrypt';
import { CRUDAccountService } from "prisma/queryData/CRUDUser";

@Controller()
export class controlAccount {
    constructor(private accountService: CRUDAccountService) { }

    @Post('createAccount')
    async handleCallback(@Body() body: any) {
        const { userName, passWord } = body

        const passWord_hash = await bcrypt.hash(passWord, 10)
        const res = await this.accountService.createAccount(userName, passWord_hash)

        return res

    }

    @Post('checkLogin')
    async checkLogin(@Body() body: any) {
        const { userName, passWord } = body
        const passWordHash = await this.accountService.getAccount(userName)
        if (passWordHash?.passWord !== null && await bcrypt.compare(passWord, passWordHash?.passWord!))
            return 
        else
            return 'user or pass dont correct!'

    }




}