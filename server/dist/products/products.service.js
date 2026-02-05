"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const node_crypto_1 = require("node:crypto");
let ProductsService = class ProductsService {
    constructor() {
        this.products = [
            {
                id: (0, node_crypto_1.randomUUID)(),
                name: 'Minimalist Desk Lamp',
                price: 89.99,
                category: 'Lighting',
                stock: 24,
                discount: 0
            },
            {
                id: (0, node_crypto_1.randomUUID)(),
                name: 'Ergonomic Office Chair',
                price: 249.0,
                category: 'Furniture',
                stock: 12,
                discount: 15
            },
            {
                id: (0, node_crypto_1.randomUUID)(),
                name: 'Wireless Mechanical Keyboard',
                price: 159.5,
                category: 'Accessories',
                stock: 40,
                discount: 10
            },
            {
                id: (0, node_crypto_1.randomUUID)(),
                name: 'UltraWide Monitor 34\"',
                price: 799.99,
                category: 'Displays',
                stock: 8,
                discount: 0
            },
            {
                id: (0, node_crypto_1.randomUUID)(),
                name: 'Noise-Cancelling Headphones',
                price: 199.99,
                category: 'Audio',
                stock: 30,
                discount: 25
            }
        ];
    }
    findAll() {
        return this.products;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
//# sourceMappingURL=products.service.js.map