import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
    constructor(config: ConfigService, private prisma: PrismaService) {
        const secret = config.get("JWT_SECRET");
        if (!secret) {
            throw new Error("JWT_SECRET environment variable is not set");
        }

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: secret,
        });
    }
    // async validate(payload: { sub: number; email: string }) {
    //     return { userId: payload.sub, email: payload.email };
    // }
    async validate(payload: { sub: number; email: string }) {
        const user = await this.prisma.users.findUnique({
            where: { id: payload.sub },
        });
        if (!user) {
            throw new Error("User not found");
        }
        else{
            delete (user as any).hash;
        }
        return user;
    }
}