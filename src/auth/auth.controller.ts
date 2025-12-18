import { Body, Controller, ParseIntPipe, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";
// import { sign } from "crypto";
import { Authdto } from "./dto";


@Controller('auth')
export class AuthController{
    constructor(private authService: AuthService){}

    @Post('signup')
    signup(@Body() dto: Authdto) {
        return this.authService.signup(dto);
    }
    // @Post('signup')
    // signup(@Body('email') email: string, 
    //         @Body('password', ParseIntPipe) password: string){
    //     console.log({
    //         email,
    //         typeOfEmail: typeof email,
    //         password,
    //         typeOfPassword: typeof password,
    //     });
    //     return this.authService.singup();
    // }
    @Post('signin')
    signin(@Body() dto: Authdto){
        return this.authService.signin(dto);
    }
}