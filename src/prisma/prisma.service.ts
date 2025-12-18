import { Injectable, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaClient } from "@prisma/client";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit{
    // constructor(prisma: PrismaService) {
    //     super({
    //         datasources: {
    //             db: {
    //                 url: "postgresql://postgres:123@localhost:5434/nest?schema=public",
    //             },
    //         },
    //     });
    //     prisma.users.findMany();
    // }

    constructor(config: ConfigService) {
    super({
      datasources: {
        db: {
          // 3. Lấy link DB từ file .env
          url: config.get('DATABASE_URL'),
        },
      },
    });
    console.log('Database URL:', config.get('DATABASE_URL'));
  }
    async onModuleInit() {
    await this.$connect();
  }
}