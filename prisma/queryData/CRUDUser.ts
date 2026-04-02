import { Injectable } from "@nestjs/common";
import { prismaClient } from "./prismaClient";

@Injectable()
export class CRUDAccountService {
  constructor(private prisma: prismaClient) {}

  createAccount(userName,passWord){
    return this.prisma.account.create({
      data:{
        userName,
        passWord
      }
    })
  }

  getAccount(userName) {
    return this.prisma.account.findUnique({
      where:userName,
      select:{
        passWord:true
      }
    })
  }
}