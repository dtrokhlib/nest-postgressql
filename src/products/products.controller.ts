import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Product } from './types/product.type.js';

@Controller('products')
export class ProductsController {

  private products: Product[] = [];

  @Get()
  getProducts() {
    return this.products;
  }

  @Post()
  createProduct(@Body() body: Product) {
    return this.products.push(body);
  }
}
