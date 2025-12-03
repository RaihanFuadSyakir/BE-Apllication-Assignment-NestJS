import {
  Controller,
  Post,
  Get,
  Body,
  HttpStatus,
  HttpCode,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PurchaseService } from './purchase.service';
import { CreatePurchaseDto } from './dto/create-purchase.dto';

interface AuthenticatedRequest extends Request {
  user: {
    id: number;
    email: string;
  };
}

@Controller('purchase')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseGuards(AuthGuard('jwt'))
  async create(
    @Body() createPurchaseDto: CreatePurchaseDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user.id;

    return this.purchaseService.createPurchase(createPurchaseDto, userId);
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  async findAllForCurrentUser(@Req() req: AuthenticatedRequest) {
    const userId = req.user.id;

    return this.purchaseService.getPurchasesByStudentId(userId);
  }
}
