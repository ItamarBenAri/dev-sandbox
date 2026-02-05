import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, shareReplay, catchError, of, startWith } from 'rxjs';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  discount: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api/products';

  readonly error = signal<string | null>(null);

  readonly products = toSignal(
    this.http.get<Product[]>(this.baseUrl).pipe(
      map((products) =>
        products.slice().sort((a, b) => a.name.localeCompare(b.name))
      ),
      catchError((err) => {
        console.error('Failed to load products:', err);
        this.error.set(
          err.status === 0 
            ? 'Cannot connect to backend server. Make sure it\'s running on http://localhost:3000' 
            : `Failed to load products: ${err.message}`
        );
        return of([] as Product[]);
      }),
      shareReplay(1)
    ),
    { initialValue: [] as Product[] }
  );
}

