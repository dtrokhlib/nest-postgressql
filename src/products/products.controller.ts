import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateProductDto } from './types/createProductDto.js';

@Controller('products')
export class ProductsController {

  private products: any[] = [];

  @Get()
  getProducts() {
    return this.products;
  }

  @Post()
  createProduct(@Body() body: CreateProductDto) {
    const newProduct = {
      ...body,
      id: this.products.length + 1,
    }
    this.products.push(newProduct);
    return newProduct;
  }
}
