import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class customJwtGuard implements CanActivate {

    constructor(private jwtService:JwtService){}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();
        const authHeader = req.headers.authorization;

        if (!authHeader)
            throw new UnauthorizedException('missing authorization header');

        const [type, token] = authHeader.split(' ');
        if (type !== 'Bearer' || !token)
            throw new UnauthorizedException('invalid authorization format')

        try {
            const payload=await this.jwtService.verifyAsync(token)
            req.user=payload;
            return true
        } catch (error) {
            throw new UnauthorizedException('invalid token')
        }
    }
}