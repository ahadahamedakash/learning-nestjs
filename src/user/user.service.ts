import { Injectable } from '@nestjs/common';
import { RegisterDto } from 'src/auth/dto/registerUser.dto';

@Injectable()
export class UserService {
  createUser(registerUserDto: RegisterDto) {
    console.log('registerUserDto', registerUserDto);
    return { message: 'user created successfully' };
  }
}
