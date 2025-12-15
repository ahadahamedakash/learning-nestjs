import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';

@Controller('auth')
export class AuthController {
  //   authService: AuthService;

  //   constructor(authService: AuthService) {
  //     this.authService = authService;
  //   }

  constructor(private readonly authService: AuthService) {
    this.authService = authService;
  }

  @Post('register')
  async register(@Body() registerUserDto: RegisterDto) {
    // LOGIC FOR USER REGISTER
    const createdUser = await this.authService.registerUser(registerUserDto);
    return createdUser;
  }
}
