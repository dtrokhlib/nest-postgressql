import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '../src/app.module.js';
import { Test } from '@nestjs/testing';
import request from 'supertest';


describe('Products', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication();

    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      transform: true,
    }));

    await app.init();
  });

  it('should create a product', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Product 1',
        priceCents: 100,
      })
      .expect(201);
  });

  it('should reject product with no name', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        priceCents: 100,
      })
      .expect(400);
  });

  it('should reject product with no price', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Product 1',
      })
      .expect(400);
  });

  it('should reject product with negative price', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Product 1',
        priceCents: -100,
      })
      .expect(400);
  });

  it('should reject product with non-integer price', () => {
    return request(app.getHttpServer())
      .post('/products')
      .send({
        name: 'Product 1',
        priceCents: 100.5,
      })
      .expect(400);
  });
});