import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';

// Define the structure of the JWT payload
interface JwtPayload {
  sub: number; // Student ID
  email: string;
}
import dotenv from 'dotenv';
dotenv.config();
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      // **IMPORTANT**: This must match the secret used in AuthModule's JwtModule.register()
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  // This method is called after the token is verified
  async validate(payload: JwtPayload) {
    // You can fetch the full user object from the database here if needed,
    // but for simplicity, we return the data from the token.
    return { id: payload.sub, email: payload.email };
  }
}
