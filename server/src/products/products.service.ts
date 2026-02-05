import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import type { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: randomUUID(),
      name: 'Minimalist Desk Lamp',
      price: 89.99,
      category: 'Lighting',
      stock: 24,
      discount: 0
    },
    {
      id: randomUUID(),
      name: 'Ergonomic Office Chair',
      price: 249.0,
      category: 'Furniture',
      stock: 12,
      discount: 15
    },
    {
      id: randomUUID(),
      name: 'Wireless Mechanical Keyboard',
      price: 159.5,
      category: 'Accessories',
      stock: 40,
      discount: 10
    },
    {
      id: randomUUID(),
      name: 'UltraWide Monitor 34\"',
      price: 799.99,
      category: 'Displays',
      stock: 8,
      discount: 0
    },
    {
      id: randomUUID(),
      name: 'Noise-Cancelling Headphones',
      price: 199.99,
      category: 'Audio',
      stock: 30,
      discount: 25
    }
  ];

  findAll(): Product[] {
    return this.products;
  }
}

