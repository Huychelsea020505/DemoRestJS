import { ForbiddenException, Injectable } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { Authdto } from "./dto";
import * as argon from "argon2";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, 
    private jwt: JwtService,
    private config: ConfigService
  ) {}

  // Đăng ký user
  async signup(dto: Authdto) {
    // Hash password
    const hash = await argon.hash(dto.password);

    try {
      // Sử dụng đúng tên model trong Prisma Client: User
      const user = await this.prisma.users.create({
        data: {
          email: dto.email,
          hash,
        },
      });

      // // Loại bỏ hash trước khi trả về
      // const { hash: _, ...result } = user;
      return this.signToken(user.id, user.email);
    } catch (error) {
      if (error instanceof PrismaClientKnownRequestError) {
        if (error.code === "P2002") {
          throw new ForbiddenException("Email này đã được sử dụng");
        }
      }
      throw error;
    }
  }

  // Đăng nhập (hiện tại chỉ trả message)
  async signin(dto: Authdto) {
    // Tìm user theo email
    const user = await this.prisma.users.findUnique({
      where: {
        email: dto.email,
      },
    });
    // Kiểm tra user tồn tại
    if (!user) {
      throw new ForbiddenException("Email không tồn tại");
    }
    // Kiểm tra mật khẩu
    const pwMatches = await argon.verify(user.hash, dto.password);
    if (!pwMatches) {
      throw new ForbiddenException("Mật khẩu không đúng");
    }
    // // Trả về message đăng nhập thành công
    // const { hash, ...result } = user;
    console.log("User đăng nhập thành công:", user.email);
    return this.signToken(user.id, user.email);
    // return { msg: "I have sign in" };
  }

  async signToken(userId: number, email: string): Promise<{ access_token: string }> {
    //phần dữ liệu (claims) được nhúng vào trong JWT
    const payload = {
      sub: userId,
      email,
    };
    //Lấy chuỗi bí mật từ cấu hình
    const secret = this.config.get('JWT_SECRET');
    const token = await this.jwt.signAsync(payload, {
      expiresIn: '15m',
      secret: secret,
    });
    return {
      access_token: token,
    };
  }
}
