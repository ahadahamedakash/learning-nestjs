import * as bcrypt from 'bcrypt';

import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async registerUser(registerUserDto: RegisterDto) {
    console.log(registerUserDto);

    const saltRounds = 10;
    const hash = await bcrypt.hash(registerUserDto.password, saltRounds);
    // 1/35/11
    // LOGIC FOR USER REGISTER
    /*
     * 1. CHECK IF EMAIL ALREADY EXIST
     * 2. HASH THE PASSWORD
     * 3. STORE THE USER INTO DB
     * 4. GENERATE JWT TOKEN
     * 5. SEND TOKEN IN RESPONSE
     */
    const user = await this.userService.createUser({
      ...registerUserDto,
      password: hash,
    });

    console.log(user);

    return user;
  }
}
