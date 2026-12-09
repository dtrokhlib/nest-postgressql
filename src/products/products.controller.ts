import { Body, Controller, Get, Post } from '@nestjs/common';
import type { CreateProductDto } from './types/createProductDto.js';

@Controller('products')
export class ProductsController {

  private products: any[] = [];

  @Get()
  getProducts() {
    return this.products;
  }

  @Post()
  createProduct(@Body() body: CreateProductDto) {
    return this.products.push(body);
  }
}
